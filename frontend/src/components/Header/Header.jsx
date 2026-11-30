// 공통 헤더 — 로고, 검색창(SearchBar), 우측 메뉴, 카테고리 메뉴(nav)를 담당합니다. 수정 시 팀 공유 필수
import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import SearchBar from "../SearchBar/SearchBar";
import useAuth from "../../hooks/useAuth";
import useRecentSearches from "../../hooks/useRecentSearches";
import useRecommendedProducts from "../../hooks/useRecommendedProducts";
import { CATEGORIES } from "../../constants/categories";
import styles from "./Header.module.css";

// 추천 검색어 — 지금은 카테고리 이름을 보여줍니다.
// TODO: 인기 검색어 API 가 생기면 그 결과로 교체해 주세요.
const SUGGESTIONS = CATEGORIES.filter((category) => category !== "기타");

export default function Header() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();

  const currentQuery = searchParams.get("q") ?? "";
  const currentCategory = searchParams.get("category");
  const isProductList = pathname === "/products";

  // 로그인 상태 (AuthProvider 가 /auth/me 로 확인한 값)
  const { isLoggedIn, logout } = useAuth();

  // 최근 검색어 — 로그인: 서버(/users/me/recent-searches), 비로그인: localStorage
  const { recentSearches, addRecent, removeRecent, clearRecent, historyKey } =
    useRecentSearches();

  // 검색창의 추천 상품 — GET /products/recommended (최근 검색어가 바뀌면 다시 불러옴)
  const recommendedProducts = useRecommendedProducts(historyKey);

  // 검색창 초기값 — /products?q=... 에서는 URL 검색어, 그 외 페이지는 빈 칸
  const initialKeyword = isProductList ? currentQuery : "";

  // 검색 (입력, 추천 검색어, 최근 검색어 클릭 모두) → 최근 검색어에 한 번 저장하고 결과 페이지로 이동
  const handleSearch = (keyword) => {
    addRecent(keyword);
    navigate(`/products?q=${encodeURIComponent(keyword)}`);
  };

  // 로그아웃 API(POST /auth/logout)가 끝난 뒤 홈으로 이동
  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  // 카테고리 메뉴 활성화 표시 (전체 = /products 에 category, q 가 모두 없을 때)
  const isAllActive = isProductList && !currentCategory && !currentQuery;
  const navClass = (active) =>
    active ? `${styles.navItem} ${styles.active}` : styles.navItem;

  return (
    <header className={styles.header}>
      <div className={styles.top}>
        <Link to="/" className={styles.logo}>
          Emade
        </Link>

        <SearchBar
          initialQuery={initialKeyword}
          onSearch={handleSearch}
          suggestions={SUGGESTIONS}
          recentSearches={recentSearches}
          onRemoveRecent={removeRecent}
          onClearRecent={clearRecent}
          recommendedProducts={recommendedProducts}
        />

        <div className={styles.menu}>
          {isLoggedIn ? (
            <button
              type="button"
              className={styles.menuItem}
              onClick={handleLogout}
            >
              로그아웃
            </button>
          ) : (
            <Link to="/login" className={styles.menuItem}>
              로그인
            </Link>
          )}
          <Link to="/mypage/wishlist" className={styles.menuItem}>
            찜
          </Link>
          <Link to="/mypage" className={styles.menuItem}>
            마이페이지
          </Link>
          <Link to="/cart" className={styles.menuItem}>
            장바구니
          </Link>
        </div>
      </div>

      <nav className={styles.nav} aria-label="카테고리">
        <Link to="/products" className={navClass(isAllActive)}>
          전체
        </Link>
        {CATEGORIES.slice(0, -1).map((category) => (
          <Link
            key={category}
            to={`/products?category=${encodeURIComponent(category)}`}
            className={navClass(isProductList && currentCategory === category)}
          >
            {category}
          </Link>
        ))}
        <NavLink to="/ranking" className={({ isActive }) => navClass(isActive)}>
          랭킹
        </NavLink>
        <Link
          to={`/products?category=${encodeURIComponent("기타")}`}
          className={navClass(isProductList && currentCategory === "기타")}
        >
          기타
        </Link>
      </nav>
    </header>
  );
}
