import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { advanceDemoTradeTime, getOrder } from "../../api/orders";
import { formatDate } from "../../utils/format";
import {
  dateText,
  Message,
  money,
  OrderBadge,
  Shell,
  useLoad,
} from "./components/MypageShared";

const STATUS_MESSAGES = {
  UPCOMING: "거래 일시에 맞춰 약속 장소에서 만나요. 결제는 현장에서 직접 해요.",
  AWAITING_CONFIRM:
    "거래가 끝났다면 확정해 주세요. 둘 중 한 명만 눌러도 완료돼요. 거래 시각부터 24시간 안에 아무도 확정하지 않으면 실패 처리돼요.",
  COMPLETED: "거래가 확정됐어요.",
  CANCELED: "취소된 거래예요.",
  FAILED: "24시간 안에 아무도 확정하지 않아 실패 처리됐어요.",
};

function statusMessage(order) {
  const status = order.displayStatus || order.status;
  if (status === "FAILED" && order.failedBy) {
    let party = "거래 당사자";
    if (order.failedBy === order.buyerId) party = "구매자";
    else if (order.failedBy === order.sellerId) party = "판매자";
    return `${party}가 거래 미성사 처리했어요.`;
  }
  return STATUS_MESSAGES[status] || "거래 상태를 확인해 주세요.";
}

function TradeStatementContent({ id }) {
  const { data: order, setData, error, loading } = useLoad(() => getOrder(id), [id]);
  const [advancing, setAdvancing] = useState(false);
  const [advanceError, setAdvanceError] = useState(null);

  const handleAdvanceTime = async () => {
    if (advancing || !order?.actions?.canAdvanceDemoTime) return;

    setAdvancing(true);
    setAdvanceError(null);
    try {
      await advanceDemoTradeTime(id);
      setData(await getOrder(id));
    } catch (err) {
      setAdvanceError(err);
    } finally {
      setAdvancing(false);
    }
  };

  return (
    <Shell>
      <h1 className="title">
        {order?.role === "buying" ? "구매 내역 확인서" : "거래 내역 확인서"}
      </h1>
      {order && <p className="statement-sub">{statusMessage(order)}</p>}
      <Message loading={loading} error={error} />

      {order && (
        <section className="receipt">
          <div className="image-slot bagphoto">
            {order.thumbnail && <img src={order.thumbnail} alt={order.productName} />}
          </div>
          <div className="receipttext">
            <h2>{order.productName}</h2>
            <strong>총 {money(order.totalPrice)}</strong>
            <hr />
            <p>구매자 : {order.buyerNickname}</p>
            <p>판매자 : {order.sellerNickname}</p>
            <p>수량 : {order.quantity}개</p>
            <p>단가 : {money(order.unitPrice)}</p>
            {order.role === "buying" && <p>{formatDate(order.tradeStartAt)} 구매</p>}
            <p>거래 정보 : {order.location} · {dateText(order.tradeStartAt)}</p>
            <p>거래 상태 : <OrderBadge order={order} /></p>

            <div className="mp-actions">
              {order.actions?.canAdvanceDemoTime && (
                <button
                  type="button"
                  className="btn-gray"
                  onClick={handleAdvanceTime}
                  disabled={advancing}
                >
                  {advancing ? "처리 중..." : "시연용 거래 시간 도착"}
                </button>
              )}
              {order.actions?.canComplete && (
                <Link className="btn-green" to={`/trade-confirm/${encodeURIComponent(order.oid)}`}>
                  거래 확정
                </Link>
              )}
              {order.actions?.canReview && (
                <Link className="btn-green" to={`/reviews/new?oid=${encodeURIComponent(order.oid)}`}>
                  리뷰 작성
                </Link>
              )}
              {order.actions?.canReorder && (
                <Link className="btn-green" to={`/products/${encodeURIComponent(order.pid)}`}>
                  다시 구매하기
                </Link>
              )}
              {order.reviewId && (
                <Link to={`/reviews/${encodeURIComponent(order.reviewId)}`}>리뷰 보러가기</Link>
              )}
            </div>
            <Message error={advanceError} />
          </div>
          <Link className="btn-green back" to="/mypage/history">목록으로</Link>
        </section>
      )}
    </Shell>
  );
}

export default function TradeStatement() {
  const { id } = useParams();
  return <TradeStatementContent key={id} id={id} />;
}
