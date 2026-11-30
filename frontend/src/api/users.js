// 회원 API — backend/routes/users.py (판매자 프로필·팔로우)
import { api } from "./client";

// 판매자 프로필 → { uid, nickname, profileImage, sellerRank(없으면 null), followingCount, followerCount, isFollowing, isMe }
export const getUserProfile = (uid) => api.get(`/users/${uid}`);

export const followUser = (uid) => api.post(`/users/${uid}/follows`);
export const unfollowUser = (uid) => api.delete(`/users/${uid}/follows`);

// ---------- 최근 검색어 (로그인 필요) ----------
//   항목: { searchId, keyword, searchedAt }  최신순, 최대 10개

// 조회 → [{ searchId, keyword, searchedAt }]
export const getRecentSearches = () => api.get("/users/me/recent-searches");

// 저장 (검색을 제출할 때 한 번) → 저장된 항목 { searchId, keyword, searchedAt }
//   같은 검색어(대소문자 무시)는 새로 쌓이지 않고 맨 앞으로 올라갑니다.
export const saveRecentSearch = (keyword) =>
  api.post("/users/me/recent-searches", { keyword });

// 개별 삭제 / 전체 삭제
export const deleteRecentSearch = (searchId) =>
  api.delete(`/users/me/recent-searches/${encodeURIComponent(searchId)}`);
export const clearRecentSearches = () =>
  api.delete("/users/me/recent-searches");
