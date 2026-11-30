// 공통 푸터 — 로고, 소개 문구, 하단 링크를 담당합니다. 수정 시 팀 공유 필수
import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

// TODO: 이용약관 / 개인정보처리방침 / 문의 페이지가 생기면 to 에 경로를 넣어 주세요.
//   경로가 없는 항목은 눌러도 아무 일이 없지 않도록 링크가 아닌 글자로 보여요.
const FOOTER_LINKS = [
  { label: "이용약관", to: null },
  { label: "개인정보처리방침", to: null },
  { label: "문의", to: null },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          Emade
        </Link>
        <p className={styles.tagline}>이화여대 학생들의 핸드메이드 마켓</p>
        <div className={styles.links}>
          {FOOTER_LINKS.map((link, i) => (
            <span key={link.label}>
              {i > 0 && <span className={styles.dot}> · </span>}
              {link.to ? <Link to={link.to}>{link.label}</Link> : <span>{link.label}</span>}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
