// 거래 확정 — 원본: trade-confirm.html / Figma 거래확정
//   주소: /trade-confirm/:id  (id = 주문 oid)
//
//   들어오면 먼저 거래 내역 확인서(GET /orders/{oid})로 지금 상태를 확인합니다.
//     - actions.canComplete = true  → '거래 완료' 버튼 사용 가능 (거래 시각 ~ +24시간)
//     - 거래 시각 전(UPCOMING)       → 아직 확정할 수 없다고 안내
//     - 이미 완료 / 실패 / 취소         → 거래 내역으로 돌아감 (더 처리할 게 없음)
//   '거래 완료' → PATCH /orders/{oid}/complete → 성공하면
//       구매자(role: buying)  → 리뷰 작성(/reviews/new?oid=)으로
//       판매자(role: selling) → 거래 내역(/mypage/history)으로
//   '거래 미성사' → 확인 창 → PATCH /orders/{oid}/fail → 거래 실패(FAILED)로 바뀌고 거래 내역으로
//                   (되돌릴 수 없어서 한 번 더 확인. 아무도 누르지 않으면 24시간 뒤 서버가 자동 실패 처리)
//   로그인이 필요한 화면이라, 로그인하지 않았으면 로그인 후 다시 이 화면으로 돌아옵니다.
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { completeTrade, failTrade, getOrder } from "../../api/orders";
import useAuth from "../../hooks/useAuth";
import { toErrorMessage } from "../../utils/validation";
import styles from "./TradeConfirm.module.css";

// 끝난 거래 (완료 · 실패 · 취소) — 이 화면에서 더 할 일이 없어서 거래 내역으로 보냄
const FINISHED = ["COMPLETED", "FAILED", "CANCELED"];

// 화면에 보여 줄 상태 정하기
//   ready: 확정 가능 / upcoming: 거래 시각 전 / done: 끝난 거래(→ 거래 내역으로 이동) / closed: 그 밖
const toView = (order) => {
  if (FINISHED.includes(order.status) || FINISHED.includes(order.displayStatus))
    return "done";
  if (order.actions?.canComplete) return "ready";
  if (order.displayStatus === "UPCOMING") return "upcoming";
  return "closed";
};

// "2026-11-03T11:00:00+09:00" → "11/3 (화) 11:00"
const formatTradeTime = (iso) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const day = "일월화수목금토"[date.getDay()];
  const time = `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
  return `${date.getMonth() + 1}/${date.getDate()} (${day}) ${time}`;
};

const TEXT = {
  ready: {
    title: "거래가 완료되었나요?",
    desc: "거래 완료를 눌러 거래를 확정해보세요",
  },
  closed: {
    title: "확정할 수 없는 거래예요",
    desc: "거래 상태는 거래 내역에서 확인해 주세요.",
  },
};

export default function TradeConfirm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { isLoggedIn, isLoading } = useAuth();

  // 불러온 주문을 어떤 id 의 것인지와 함께 보관
  const [result, setResult] = useState({ id: null, order: null, error: "" });
  const [sending, setSending] = useState(null); // 보내는 중인 요청: "complete" | "fail" | null
  const [error, setError] = useState("");

  // 로그인 안 했으면 로그인 화면으로 (로그인 후 다시 여기로)
  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      navigate("/login", { replace: true, state: { from: pathname } });
    }
  }, [isLoading, isLoggedIn, navigate, pathname]);

  // 주문 상태 불러오기
  useEffect(() => {
    if (!isLoggedIn) return;
    let ignore = false;
    getOrder(id)
      .then((order) => !ignore && setResult({ id, order, error: "" }))
      .catch(
        (err) =>
          !ignore && setResult({ id, order: null, error: toErrorMessage(err) }),
      );
    return () => {
      ignore = true;
    };
  }, [id, isLoggedIn]);

  // 이미 끝난 주문(완료 · 실패 · 취소)으로 들어오면 (새로고침 · 뒤로 가기 등) 바로 거래 내역으로
  const loadedOrder = result.id === id ? result.order : null;
  useEffect(() => {
    if (loadedOrder && toView(loadedOrder) === "done") {
      navigate("/mypage/history", { replace: true });
    }
  }, [loadedOrder, navigate]);

  // 거래 확정이 끝난 뒤 이동: 구매자는 리뷰 작성, 판매자는 거래 내역
  //   (뒤로 가기로 이 화면에 다시 오지 않게 replace)
  const goNext = () => {
    const next =
      loadedOrder?.role === "buying"
        ? `/reviews/new?oid=${encodeURIComponent(id)}`
        : "/mypage/history";
    navigate(next, { replace: true });
  };

  const goHistory = () => navigate("/mypage/history", { replace: true });

  // 처리할 수 없다는 에러가 오면 주문을 다시 확인해서
  //   그 사이 끝난 거래(상대방이 미성사 · 확정, 24시간 지남)면 거래 내역으로, 아니면 에러 문구
  const handleRejected = async (err) => {
    try {
      const latest = await getOrder(id);
      if (toView(latest) === "done") {
        goHistory();
        return;
      }
    } catch {
      // 다시 확인하지 못하면 원래 에러를 보여 줌
    }
    setError(toErrorMessage(err));
    setSending(null);
  };

  const handleComplete = async () => {
    if (sending) return;
    setSending("complete");
    setError("");
    try {
      await completeTrade(id);
      goNext();
    } catch (err) {
      // 상대방이 먼저 확정했으면 이미 완료된 것 → 똑같이 다음 화면으로
      if (err.code === "ORDER_ALREADY_COMPLETED") goNext();
      // 상대방이 먼저 미성사로 처리했거나 기한이 지났으면 → 거래 내역으로
      else await handleRejected(err);
    }
  };

  // 미성사: 확인 후 PATCH /orders/{oid}/fail → 거래 실패로 바뀌고 거래 내역으로
  const handleFail = async () => {
    if (sending) return;
    const ok = window.confirm(
      "거래가 이루어지지 않았나요?\n미성사로 처리하면 '거래 실패'로 바뀌고 되돌릴 수 없어요.",
    );
    if (!ok) return;
    setSending("fail");
    setError("");
    try {
      await failTrade(id);
      goHistory();
    } catch (err) {
      // 이미 실패 처리됐거나(상대방 · 24시간 지남) 상대방이 먼저 확정했으면 → 거래 내역으로
      if (
        err.code === "ORDER_ALREADY_FAILED" ||
        err.code === "ORDER_ALREADY_COMPLETED"
      )
        goHistory();
      else await handleRejected(err);
    }
  };

  if (isLoading || !isLoggedIn) return null; // 로그인 확인 중에는 빈 화면

  const isCurrent = result.id === id;
  const order = loadedOrder;
  const loadError = isCurrent ? result.error : "";
  const view = order ? toView(order) : null;

  const text =
    view === "upcoming"
      ? {
          title: "아직 거래 시각 전이에요",
          desc: `${formatTradeTime(order.tradeStartAt)} 이후에 거래를 확정할 수 있어요.`,
        }
      : TEXT[view];

  return (
    <div className={styles.page}>
      <main className={styles.card}>
        <Link to="/" className={styles.logo}>
          Emade
        </Link>
        <p className={styles.label}>거래확정</p>

        {loadError ? (
          <p className={`${styles.desc} ${styles.loadMessage}`} role="alert">
            {loadError}
          </p>
        ) : !view || view === "done" ? (
          <p className={`${styles.desc} ${styles.loadMessage}`}>
            거래 정보를 불러오는 중이에요.
          </p>
        ) : (
          <>
            {order?.productName && (
              <p className={styles.product}>{order.productName}</p>
            )}
            <h1 className={styles.title}>{text.title}</h1>
            <p className={styles.desc}>{text.desc}</p>

            <div className={styles.actions}>
              {view === "ready" ? (
                <>
                  <button
                    type="button"
                    className={`${styles.button} ${styles.primary}`}
                    onClick={handleComplete}
                    disabled={Boolean(sending)}
                  >
                    {sending === "complete" ? "처리 중..." : "거래 완료"}
                  </button>
                  <button
                    type="button"
                    className={styles.button}
                    onClick={handleFail}
                    disabled={Boolean(sending)}
                  >
                    {sending === "fail" ? "처리 중..." : "거래 미성사"}
                  </button>
                </>
              ) : (
                <Link to={`/mypage/history/${id}`} className={styles.button}>
                  거래 내역 보기
                </Link>
              )}
            </div>
          </>
        )}

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
      </main>
    </div>
  );
}
