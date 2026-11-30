// 랭킹 — 원본: ranking.html / Figma 랭킹   (담당: 유나)
//   주소: /ranking  (헤더 '랭킹' 메뉴)
//
// API
//   GET /products/popular?limit=9   인기 상품 (어제 랭킹 점수 순) — 1~3위 큰 카드, 4~9위 가로 카드
//   GET /rankings/sellers?limit=6   인기 판매자 (판매 수 같으면 같은 순위)
//   인기 상품 응답에 sellerNickname·sellerImage가 함께 와서 판매자를 따로 조회하지 않음
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../../components/Card/Card";
import { getPopularProducts, toCardProduct } from "../../api/products";
import { getTopSellers } from "../../api/rankings";
import { toErrorMessage } from "../../utils/validation";
import profileIcon from "../../assets/svg/profile.svg";
import styles from "./Ranking.module.css";

const PRODUCT_COUNT = 9; // 명세 최대 10
const SELLER_COUNT = 6;
// 순위 숫자 기준 (같은 순위면 같은 뱃지)
const BADGE_CLASS = { 1: styles.first, 2: styles.second, 3: styles.third };

// 불러오는 중: null / 실패: { error } / 성공: 배열
export default function Ranking() {
  const [products, setProducts] = useState(null);
  const [sellers, setSellers] = useState(null);
  const [version, setVersion] = useState(0); // 다시 시도

  useEffect(() => {
    let ignore = false;
    getPopularProducts({ limit: PRODUCT_COUNT })
      .then((data) => !ignore && setProducts((Array.isArray(data) ? data : (data?.items ?? [])).map(toCardProduct)))
      .catch((err) => !ignore && setProducts({ error: toErrorMessage(err) }));
    getTopSellers(SELLER_COUNT)
      .then((data) => !ignore && setSellers(Array.isArray(data) ? data : []))
      .catch((err) => !ignore && setSellers({ error: toErrorMessage(err) }));
    return () => {
      ignore = true;
    };
  }, [version]);

  const retry = () => {
    setProducts(null);
    setSellers(null);
    setVersion((v) => v + 1);
  };
  const productList = Array.isArray(products) ? products : [];
  const sellerList = Array.isArray(sellers) ? sellers : [];

  const top = productList.slice(0, 3);
  const rest = productList.slice(3);

  return (
    <div className={styles.page}>
      <div className={styles.ranking}>
        {/* ===== 인기 상품 ===== */}
        <section className={styles.popular}>
          <h1 className={styles.title}>인기 상품</h1>
          {products?.error && <ErrorMessage message={products.error} onRetry={retry} />}
          {products?.length === 0 && <p className={styles.message}>아직 집계된 인기 상품이 없어요.</p>}

          <ol className={styles.top}>
            {top.map((product, i) => (
              <li key={product.pid} className={styles.topItem}>
                <span className={`${styles.badge} ${BADGE_CLASS[product.rank ?? i + 1] ?? ""}`}>
                  {product.rank ?? i + 1}
                </span>
                <Card product={product} />
              </li>
            ))}
          </ol>

          {rest.length > 0 && (
            <ol className={styles.rest} start={4}>
              {rest.map((product, i) => (
                <li key={product.pid} className={styles.restItem}>
                  <span className={styles.rankNum}>{product.rank ?? i + 4}</span>
                  <Card product={product} variant="horizontal" />
                </li>
              ))}
            </ol>
          )}
        </section>

        {/* ===== 인기 판매자 ===== */}
        <section className={styles.sellers}>
          <h2 className={styles.title}>인기 판매자</h2>
          {sellers?.error && <ErrorMessage message={sellers.error} onRetry={retry} />}
          {sellers?.length === 0 && <p className={styles.message}>아직 판매 기록이 있는 판매자가 없어요.</p>}
          <ol className={styles.sellerList}>
            {sellerList.map((seller) => (
              <li key={seller.uid} className={styles.sellerRow}>
                <span className={styles.rankNum}>{seller.rank}</span>
                <img
                  className={styles.sellerImg}
                  src={seller.profileImage || profileIcon}
                  alt=""
                  onError={(e) => {
                    e.currentTarget.src = profileIcon;
                  }}
                />
                <div className={styles.sellerInfo}>
                  <p className={styles.sellerName}>{seller.nickname}</p>
                  <p className={styles.sellerCount}>판매 {Number(seller.soldCount ?? 0).toLocaleString()}건</p>
                </div>
                <Link to={`/sellers/${seller.uid}/products`} className={styles.sellerBtn}>
                  상품 보기
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}

function ErrorMessage({ message, onRetry }) {
  return (
    <div className={styles.message} role="alert">
      <p>{message}</p>
      <button type="button" className={styles.retry} onClick={onRetry}>
        다시 시도
      </button>
    </div>
  );
}
