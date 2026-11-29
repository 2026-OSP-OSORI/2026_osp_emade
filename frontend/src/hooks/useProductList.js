// 상품 목록 불러오기 (GET /products, 커서 방식) — 상품 목록 · 판매자별 상품에서 사용
//   const { products, loading, error, moreError, hasMore, loadMore } = useProductList({ query, category, sellerId, sort }, 20);
//   조건(params)이 바뀌면 처음부터 다시 불러오고, loadMore() 는 nextCursor 로 다음 묶음을 이어 붙입니다.
//   error: 첫 목록 실패 / moreError: 더보기 실패 (다시 눌러 성공하면 사라짐)
import { useCallback, useEffect, useState } from "react";
import { getProducts, toCardProduct, toProductList } from "../api/products";
import { toErrorMessage } from "../utils/validation";

export default function useProductList(params, limit = 20) {
  const key = JSON.stringify(params); // 조건이 같으면 다시 부르지 않도록 문자열로 비교
  const [state, setState] = useState({ key: null, products: [], nextCursor: null, error: "", moreError: "" });
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    let ignore = false;
    getProducts({ ...JSON.parse(key), limit })
      .then((data) => {
        if (ignore) return;
        const { list, nextCursor } = toProductList(data);
        setState({ key, products: list.map(toCardProduct), nextCursor, error: "", moreError: "" });
      })
      .catch(
        (err) => !ignore && setState({ key, products: [], nextCursor: null, error: toErrorMessage(err), moreError: "" }),
      );
    return () => {
      ignore = true;
    };
  }, [key, limit]);

  const loadMore = useCallback(async () => {
    if (!state.nextCursor || loadingMore) return;
    setLoadingMore(true);
    try {
      const data = await getProducts({ ...JSON.parse(key), limit, cursor: state.nextCursor });
      const { list, nextCursor } = toProductList(data);
      setState((prev) =>
        prev.key === key
          ? { ...prev, products: [...prev.products, ...list.map(toCardProduct)], nextCursor, moreError: "" }
          : prev,
      );
    } catch (err) {
      setState((prev) => (prev.key === key ? { ...prev, moreError: toErrorMessage(err) } : prev));
    } finally {
      setLoadingMore(false);
    }
  }, [key, limit, state.nextCursor, loadingMore]);

  return {
    products: state.key === key ? state.products : [],
    loading: state.key !== key, // 조건이 바뀌고 아직 응답 전
    loadingMore,
    error: state.key === key ? state.error : "",
    moreError: state.key === key ? state.moreError : "",
    hasMore: state.key === key && Boolean(state.nextCursor),
    loadMore,
  };
}

// 페이지 번호 방식 (상품 목록 — Figma 하단 < 1 2 3 >)
//   const { products, loading, error, page, totalPages } = useProductPages(params, 20, { page, filter });
//   page 는 바깥(주소 ?page=)에서 받아서, 상세에 갔다가 뒤로 와도 같은 페이지가 보여요.
//
//   filter 없음 → 명세의 커서 방식. 지나간 페이지 커서를 sessionStorage 에 기억해 두고,
//                 모르는 페이지(새로고침 등)는 앞 페이지부터 이어서 불러와 커서를 찾아요.
//                 전체 개수를 모르기 때문에 '알게 된 페이지 + 다음 페이지가 있으면 1' 까지 번호가 보여요.
//   filter 있음 → 명세에 가격 필터가 없어서, 조건에 맞는 상품을 끝까지 불러온 뒤 화면에서 거르고 나눠요.
//                 (페이지마다 개수가 달라지거나 다른 페이지 상품이 빠지지 않도록)
const FETCH_ALL_LIMIT = 50; // 백엔드 최대 limit
const FETCH_ALL_MAX_REQUESTS = 20; // 최대 1,000개까지

const CURSOR_STORE = "productPageCursors";
const readCursors = (key) => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(CURSOR_STORE) ?? "{}")[key];
    return Array.isArray(saved) && saved[0] === null ? saved : [null];
  } catch {
    return [null];
  }
};
const saveCursors = (key, cursors) => {
  try {
    const all = JSON.parse(sessionStorage.getItem(CURSOR_STORE) ?? "{}");
    sessionStorage.setItem(CURSOR_STORE, JSON.stringify({ ...all, [key]: cursors }));
  } catch {
    // 저장 못 해도 목록은 그대로 동작 (뒤로 오면 앞 페이지부터 다시 찾음)
  }
};

export function useProductPages(params, limit = 20, { page: wantedPage = 1, filter } = {}) {
  const key = JSON.stringify(params);
  const filterMode = typeof filter === "function";
  const id = `${key}|${filterMode ? "all" : wantedPage}`;
  const [result, setResult] = useState({ id: null, products: [], page: 1, totalPages: 1, error: "" });

  useEffect(() => {
    let ignore = false;
    const base = JSON.parse(key);

    const run = async () => {
      if (filterMode) {
        // 끝까지 불러오기
        const all = [];
        let cursor = null;
        for (let i = 0; i < FETCH_ALL_MAX_REQUESTS; i++) {
          const { list, nextCursor } = toProductList(await getProducts({ ...base, limit: FETCH_ALL_LIMIT, cursor }));
          all.push(...list.map(toCardProduct));
          if (!nextCursor) break;
          cursor = nextCursor;
        }
        return { products: all };
      }

      // 커서 방식 — 원하는 페이지의 커서까지 이어서 찾기
      const cursors = readCursors(key);
      let page = Math.max(1, wantedPage);
      let index = Math.min(page, cursors.length) - 1;
      for (;;) {
        const { list, nextCursor } = toProductList(await getProducts({ ...base, limit, cursor: cursors[index] }));
        if (nextCursor && cursors.length === index + 1) cursors.push(nextCursor);
        if (index + 1 >= page || !nextCursor) {
          if (index + 1 < page) page = index + 1; // 없는 페이지면 마지막 페이지
          saveCursors(key, cursors);
          return { products: list.map(toCardProduct), page, totalPages: cursors.length };
        }
        index += 1;
      }
    };

    run()
      .then((data) => !ignore && setResult({ id, page: 1, totalPages: 1, ...data, error: "" }))
      .catch((err) => !ignore && setResult({ id, products: [], page: 1, totalPages: 1, error: toErrorMessage(err) }));
    return () => {
      ignore = true;
    };
  }, [id, key, limit, wantedPage, filterMode]);

  const ready = result.id === id;
  if (filterMode) {
    const matched = ready ? result.products.filter(filter) : [];
    const totalPages = Math.max(1, Math.ceil(matched.length / limit));
    const page = Math.min(Math.max(1, wantedPage), totalPages);
    return {
      products: matched.slice((page - 1) * limit, page * limit),
      loading: !ready,
      error: ready ? result.error : "",
      page,
      totalPages,
    };
  }
  return {
    products: ready ? result.products : [],
    loading: !ready,
    error: ready ? result.error : "",
    page: ready ? result.page : wantedPage,
    totalPages: ready ? result.totalPages : Math.max(wantedPage, 1),
  };
}
