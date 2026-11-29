// 로그인 상태 보관 — App.jsx 에서 앱 전체를 감싸고 있습니다. (BrowserRouter 안쪽)
// 로그인 방식: Flask 세션(쿠키)
//
// 로그인 만료: API 가 LOGIN_REQUIRED 를 주면 client.js 가 AUTH_EXPIRED_EVENT 를 알립니다.
//   → 로그인 상태를 초기화하고, 보던 주소를 state.from 에 담아 로그인 화면으로 보냅니다.
//     (로그인하면 그 화면으로 돌아옵니다. 로그인·회원가입 화면에서는 이동하지 않음)
//
// 앱이 켜질 때(새로고침 포함) GET /auth/me 로 로그인 상태를 확인합니다.
// 확인이 끝나기 전에는 isLoading 이 true 입니다.
//
// /auth/me 응답 (백1 API 명세 1번)
//   로그인:   data: { isLoggedIn: true,  uid: "-NxA8f2k..." }
//   로그아웃: data: { isLoggedIn: false, uid: null }
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMe, logout as logoutApi } from "../api/auth";
import { AUTH_EXPIRED_EVENT } from "../api/client";
import { AuthContext } from "../hooks/useAuth";

// /auth/me 응답(data)에서 uid 꺼내기 — 로그아웃 상태면 null
const toUid = (data) => (data?.isLoggedIn ? data.uid : null);

const AUTH_PAGES = ["/login", "/signup"];

export default function AuthProvider({ children }) {
  const [uid, setUid] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // 만료 알림을 받았을 때 '로그인했던 상태였는지' 알기 위해 현재 uid 를 ref 에도 보관
  const uidRef = useRef(null);
  useEffect(() => {
    uidRef.current = uid;
  }, [uid]);

  // 앱이 켜질 때 한 번 로그인 상태 확인
  useEffect(() => {
    getMe()
      .then((data) => setUid(toUid(data)))
      .catch(() => setUid(null)) // 서버 꺼짐 등 → 로그아웃 상태로
      .finally(() => setIsLoading(false));
  }, []);

  // 로그인 만료 (세션 끊김) → 로그아웃 상태로 바꾸고 로그인 화면으로
  useEffect(() => {
    const handleExpired = () => {
      const wasLoggedIn = uidRef.current !== null; // 로그인했던 상태면 '만료' 안내를 띄움
      setUid(null);
      const { pathname, search } = window.location;
      if (AUTH_PAGES.includes(pathname)) return; // 이미 로그인·회원가입 화면
      navigate("/login", {
        replace: true,
        state: { from: pathname + search, expired: wasLoggedIn },
      });
    };
    window.addEventListener(AUTH_EXPIRED_EVENT, handleExpired);
    return () => window.removeEventListener(AUTH_EXPIRED_EVENT, handleExpired);
  }, [navigate]);

  // 서버에 로그인 상태를 다시 물어보기 (로그인 성공 후 호출)
  // 로그인 상태면 true 를 돌려줍니다. (쿠키가 저장되지 않은 경우 등을 로그인 화면에서 알아차리기 위해)
  const refresh = async () => {
    try {
      const nextUid = toUid(await getMe());
      setUid(nextUid);
      return Boolean(nextUid);
    } catch {
      setUid(null);
      return false;
    }
  };

  const value = {
    uid, // 로그인한 사용자 ID (로그아웃 상태면 null) — 내 페이지·내 리뷰인지 판단할 때 사용
    isLoggedIn: Boolean(uid),
    isLoading, // 로그인 확인 중이면 true

    // 로그인 페이지: 로그인 API(/auth/login) 성공 후 호출
    //   로그인 API 는 사용자 정보를 주지 않아서(data: null), /auth/me 로 다시 확인합니다.
    refresh,

    // 로그아웃: 서버 세션을 지우고 화면도 로그아웃 상태로
    logout: async () => {
      try {
        await logoutApi();
      } catch {
        // 이미 로그아웃된 상태(401) 등은 무시
      } finally {
        setUid(null);
      }
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
