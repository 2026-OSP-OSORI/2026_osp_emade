// 추천 상품 — GET /products/recommended (로그인 선택, 최대 4개)
//   로그인 상태면 최근 검색어와 이름이 맞는 상품이 먼저 옵니다.
//
// 사용법: const products = useRecommendedProducts(refreshKey);
//   refreshKey 가 바뀌면 다시 불러옵니다. (예: useRecentSearches 의 historyKey — 검색할 때마다 추천이 바뀜)
//   다시 불러오는 동안에는 이전 목록을 그대로 보여 주고, 실패하면 빈 목록입니다.
import { useEffect, useState } from "react";
import { getRecommendedProducts } from "../api/products";

export const RECOMMENDED_LIMIT = 4;

export default function useRecommendedProducts(
  refreshKey,
  limit = RECOMMENDED_LIMIT,
) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let ignore = false; // 늦게 도착한 이전 응답은 무시
    getRecommendedProducts({ limit })
      .then(
        (data) =>
          !ignore &&
          setProducts(Array.isArray(data) ? data : (data?.items ?? [])),
      )
      .catch(() => !ignore && setProducts([]));
    return () => {
      ignore = true;
    };
  }, [refreshKey, limit]);

  return products;
}
