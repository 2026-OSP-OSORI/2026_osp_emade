// 최근 검색어
//   로그인 상태  → 서버에 저장 (GET·POST·DELETE /users/me/recent-searches) — 다른 기기에서도 같은 목록
//   비로그인 상태 → 브라우저(localStorage)에 저장 (새로고침해도 남아 있음)
//
// 사용법: const { recentSearches, addRecent, removeRecent, clearRecent, historyKey } = useRecentSearches();
//   recentSearches  [{ term, date, searchId? }] 최신순, 최대 10개 (SearchBar 의 recentSearches 에 그대로 넘기면 됨)
//   addRecent(term) 검색을 제출할 때 한 번 호출 — 같은 검색어는 맨 앞으로 올라갑니다.
//   removeRecent(term) / clearRecent()  개별 삭제 / 전체 삭제
//   historyKey      서버에 저장된 목록이 바뀌면 달라지는 값 (추천 상품을 다시 불러올 때 사용)
//
// 화면은 바로 바꾸고(낙관적 업데이트) 서버 요청이 실패하면 서버 목록을 다시 불러옵니다.
import { useCallback, useEffect, useMemo, useState } from "react";
import useAuth from "./useAuth";
import {
  clearRecentSearches,
  deleteRecentSearch,
  getRecentSearches,
  saveRecentSearch,
} from "../api/users";

const STORAGE_KEY = "emade:recentSearches";
const MAX_COUNT = 10;

// ---------- 비로그인: localStorage ----------
const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const save = (list) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // 저장 공간이 막혀 있어도(시크릿 모드 등) 화면은 그대로 동작
  }
};

// 11.19 형식
const toDateLabel = (value) => {
  const d = value ? new Date(value) : new Date();
  if (Number.isNaN(d.getTime())) return "";
  return `${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
};

// 서버와 같은 기준으로 같은 검색어인지 비교 (유니코드 정규화 + 대소문자 무시)
const sameKeyword = (a, b) =>
  a.normalize("NFC").toLowerCase() === b.normalize("NFC").toLowerCase();

// 서버 항목 → SearchBar 항목
const toItem = (entry) => ({
  term: entry.keyword,
  date: toDateLabel(entry.searchedAt),
  searchId: entry.searchId,
});

export default function useRecentSearches() {
  const { uid } = useAuth();

  // 비로그인 목록
  const [localList, setLocalList] = useState(load);

  // 로그인 목록 — 어떤 사용자(uid)의 목록인지 함께 보관
  //   (로그아웃하거나 다른 계정으로 바뀌면 이전 목록이 보이지 않게)
  const [server, setServer] = useState({ uid: null, list: [] });
  const [reloadCount, setReloadCount] = useState(0);
  const serverList = useMemo(
    () => (uid && server.uid === uid ? server.list : []),
    [uid, server],
  );

  // 로그인하면 서버 목록 불러오기 (실패하면 다시 불러오기도 이 효과가 담당)
  useEffect(() => {
    if (!uid) return;
    let ignore = false;
    getRecentSearches()
      .then(
        (list) =>
          !ignore && setServer({ uid, list: Array.isArray(list) ? list : [] }),
      )
      .catch(() => !ignore && setServer({ uid, list: [] }));
    return () => {
      ignore = true;
    };
  }, [uid, reloadCount]);

  const reload = useCallback(() => setReloadCount((n) => n + 1), []);

  const updateServer = useCallback(
    (makeNext) =>
      setServer((prev) => ({
        uid,
        list: makeNext(prev.uid === uid ? prev.list : []),
      })),
    [uid],
  );

  const updateLocal = useCallback((makeNext) => {
    setLocalList((prev) => {
      const next = makeNext(prev);
      save(next);
      return next;
    });
  }, []);

  // 검색 제출 시 저장
  const addRecent = useCallback(
    (term) => {
      if (!uid) {
        updateLocal((prev) =>
          [
            { term, date: toDateLabel() },
            ...prev.filter((item) => item.term !== term),
          ].slice(0, MAX_COUNT),
        );
        return;
      }
      // 바로 맨 앞에 보여 주고, 서버 응답(searchId 포함)으로 바꿔 끼우기
      const pending = {
        searchId: null,
        keyword: term,
        searchedAt: new Date().toISOString(),
      };
      updateServer((list) =>
        [pending, ...list.filter((e) => !sameKeyword(e.keyword, term))].slice(
          0,
          MAX_COUNT,
        ),
      );
      saveRecentSearch(term)
        .then((saved) =>
          updateServer((list) =>
            list.map((e) => (sameKeyword(e.keyword, term) ? saved : e)),
          ),
        )
        .catch(reload);
    },
    [uid, updateLocal, updateServer, reload],
  );

  // 개별 삭제
  const removeRecent = useCallback(
    (term) => {
      if (!uid) {
        updateLocal((prev) => prev.filter((item) => item.term !== term));
        return;
      }
      const target = serverList.find((e) => e.keyword === term);
      updateServer((list) => list.filter((e) => e.keyword !== term));
      if (target?.searchId) deleteRecentSearch(target.searchId).catch(reload);
      else reload(); // 아직 저장 중이던 검색어면 서버 목록으로 다시 맞추기
    },
    [uid, serverList, updateLocal, updateServer, reload],
  );

  // 전체 삭제
  const clearRecent = useCallback(() => {
    if (!uid) {
      updateLocal(() => []);
      return;
    }
    updateServer(() => []);
    clearRecentSearches().catch(reload);
  }, [uid, updateLocal, updateServer, reload]);

  const recentSearches = uid ? serverList.map(toItem) : localList;

  // 서버에 확정된 목록이 바뀔 때만 달라지는 값 (저장 중인 항목은 제외)
  const historyKey = uid
    ? `${uid}:${serverList
        .map((e) => e.searchId)
        .filter(Boolean)
        .join(",")}`
    : "guest";

  return { recentSearches, addRecent, removeRecent, clearRecent, historyKey };
}
