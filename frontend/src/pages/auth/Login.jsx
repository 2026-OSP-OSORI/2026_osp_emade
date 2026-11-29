// 로그인 — 원본: login.html / Figma 로그인 (비활성화 · 활성화 · 에러)
//
// 상태
//   비활성화  이메일·비밀번호 중 하나라도 비어 있거나 전송 중이면 버튼 회색
//   활성화    두 칸 모두 입력되면 버튼 초록
//   에러      로그인 실패 시 비밀번호 칸 아래 빨간 문구 (서버 문구 그대로)
//
// 흐름
//   POST /auth/login 성공 → Flask 가 세션 쿠키를 심어 줌
//   → refresh() 로 /auth/me 를 다시 물어 로그인 상태 확인
//   → 원래 가려던 페이지(state.from)로 이동, 없으면 메인
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { login } from "../../api/auth";
import useAuth from "../../hooks/useAuth";
import { cleanEmail, toErrorMessage } from "../../utils/validation";
import AuthField from "./components/AuthField";
import { getRedirectPath } from "../../utils/redirect";
import styles from "./Auth.module.css";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoggedIn, isLoading, refresh } = useAuth();

  const redirectTo = getRedirectPath(location.state?.from);
  const justSignedUp = Boolean(location.state?.signedUp);
  const sessionExpired = Boolean(location.state?.expired); // 로그인 만료로 넘어온 경우

  // 회원가입 직후에는 가입한 이메일을 미리 채워 둠
  const [email, setEmail] = useState(location.state?.email ?? "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  // 처음 들어왔을 때 비어 있는 칸에 커서
  useEffect(() => {
    (emailRef.current?.value ? passwordRef : emailRef).current?.focus();
  }, []);

  // 이미 로그인한 상태로 /login 에 들어오면 돌려보내기
  useEffect(() => {
    if (!isLoading && isLoggedIn && !submitting) {
      navigate(redirectTo, { replace: true });
    }
  }, [isLoading, isLoggedIn, submitting, navigate,