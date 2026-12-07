// client.js — 모든 Flask API 호출이 거치는 공통 함수
//
// - 개발 중에는 vite.config.js 프록시가 /api 요청을 Flask(5000번 포트)로 넘겨줍니다.
// - 성공 응답: { "success": true,  "data": { ... } }                       → data 만 돌려줌
// - 실패 응답: { "success": false, "error": { "code": "...", "message": "...", "details"? } } → 에러를 던짐
//   (backend/utils/response.py 형식)
// - 로그인은 Flask 세션(쿠키) 방식 → credentials: 'include' 로 쿠키를 함께 보냅니다.
//
// 에러 판정
//   - success 가 true 가 아니면 모두 에러로 처리합니다. (HTTP 200 이어도 success 가 없으면 에러)
//   - 서버에 연결하지 못했거나(네트워크 에러) JSON 이 아닌 응답이면 아래 한글 문구로 바꿔서 던집니다.
//   - 던지는 에러: error.message(화면 문구, * 로 시작), error.status(HTTP 상태, 연결 실패는 0),
//                 error.code(서버 오류 코드 또는 NETWORK_ERROR / INVALID_RESPONSE), error.details
//
// 로그인 만료
//   - 서버가 LOGIN_REQUIRED 를 주면 AUTH_EXPIRED_EVENT 를 알립니다.
//     AuthProvider 가 받아서 로그인 상태를 초기화하고 로그인 화면으로 보냅니다.
//   - 로그아웃 요청처럼 알릴 필요가 없는 요청은 { skipAuthExpired: true } 를 넘깁니다.

const BASE_URL = "/api";

export const AUTH_EXPIRED_EVENT = "emade:auth-expired";

// 서버 문구가 없을 때 쓰는 안내 문구 (HTTP 상태별)
const FALLBACK_MESSAGES = {
  0: "*서버에 연결할 수 없어요. 인터넷 연결을 확인하고 잠시 후 다시 시도해 주세요.",
  400: "*요청 내용을 다시 확인해 주세요.",
  401: "*로그인이 필요한 기능입니다.",
  403: "*접근 권한이 없습니다.",
  404: "*요청한 정보를 찾을 수 없어요.",
  405: "*지원하지 않는 요청이에요.",
  413: "*파일 용량이 너무 커요. 더 작은 파일을 올려 주세요.",
  429: "*요청이 너무 많아요. 잠시 후 다시 시도해 주세요.",
};
// 502·503·504: 중간 서버(개발 중에는 Vite 프록시)가 Flask 에 닿지 못한 경우 → 연결 실패 문구
[502, 503, 504].forEach((status) => {
  FALLBACK_MESSAGES[status] = FALLBACK_MESSAGES[0];
});
const SERVER_ERROR_MESSAGE =
  "*서버에 문제가 생겼어요. 잠시 후 다시 시도해 주세요.";
const INVALID_RESPONSE_MESSAGE =
  "*서버 응답을 읽을 수 없어요. 잠시 후 다시 시도해 주세요.";

const fallbackMessage = (status) =>
  FALLBACK_MESSAGES[status] ??
  (status >= 500 ? SERVER_ERROR_MESSAGE : INVALID_RESPONSE_MESSAGE);

const createError = ({ message, status, code, details }) => {
  const error = new Error(message);
  error.status = status; // 0: 연결 실패, 401: 로그인 필요, 403: 권한 없음, 404: 없음 등
  error.code = code; // 예: 'LOGIN_REQUIRED', 'NETWORK_ERROR', 'INVALID_RESPONSE'
  error.details = details; // 예약 실패 항목 등 (백엔드가 줄 때만)
  return error;
};

export async function request(
  path,
  { method = "GET", body, headers, skipAuthExpired = false } = {},
) {
  const isFormData = body instanceof FormData;

  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      credentials: "include",
      headers: {
        ...(body && !isFormData ? { "Content-Type": "application/json" } : {}),
        ...headers,
      },
      // 이미지 업로드(FormData)는 그대로, 나머지는 JSON 으로 변환
      body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
    });
  } catch {
    // 서버가 꺼져 있거나 인터넷이 끊긴 경우
    throw createError({
      message: FALLBACK_MESSAGES[0],
      status: 0,
      code: "NETWORK_ERROR",
    });
  }

  const json = await res.json().catch(() => null); // JSON 이 아니면 null

  if (json?.success === true) return json.data;

  // ---------- 여기부터는 모두 실패 ----------
  const serverError = json?.error;
  const error = serverError
    ? createError({
        message: serverError.message || fallbackMessage(res.status),
        status: res.status,
        code: serverError.code,
        details: serverError.details,
      })
    : createError({
        // JSON 이 아니거나 형식이 다른 응답 (Flask 기본 404/500 페이지, 프록시 오류 등)
        message: res.ok
          ? INVALID_RESPONSE_MESSAGE
          : fallbackMessage(res.status),
        status: res.status,
        code: res.status >= 500 ? "SERVER_ERROR" : "INVALID_RESPONSE",
      });

  if (error.code === "LOGIN_REQUIRED" && !skipAuthExpired) {
    window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT));
  }

  throw error;
}

export const api = {
  get: (path, options) => request(path, options),
  post: (path, body, options) =>
    request(path, { ...options, method: "POST", body }),
  put: (path, body, options) =>
    request(path, { ...options, method: "PUT", body }),
  patch: (path, body, options) =>
    request(path, { ...options, method: "PATCH", body }),
  delete: (path, body, options) =>
    request(path, { ...options, method: "DELETE", body }),
};
