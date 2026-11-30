// 주문(POST /orders) 실패 문구 — 상품 상세 · 장바구니에서 사용
//   백엔드 에러: { code, message, details: { index, cartKey?, reason?, conflictWith? } }
//   index·cartKey 로 어떤 상품이 실패했는지 알 수 있어서, 화면에서 해당 상품을 표시하는 데 씁니다.
import { toErrorMessage } from "./validation";

// 에러 코드별로 사용자가 할 일 덧붙이기
const NEXT_STEP = {
  OUT_OF_STOCK: "수량을 줄여서 다시 시도해 주세요.",
  PRODUCT_NOT_AVAILABLE: "지금은 구매할 수 없는 상품이에요.",
  PRODUCT_NOT_FOUND: "삭제된 상품이에요.",
  INVALID_LOCATION: "거래 장소를 다시 선택해 주세요.",
  PAST_TIME_BLOCK: "거래 시간을 다시 선택해 주세요.",
  BOOKING_NOT_AVAILABLE: "거래 시간을 다시 선택해 주세요.",
  BOOKING_CONFLICT: "거래 시간을 다시 선택해 주세요.",
  SCHEDULE_NOT_FOUND: "판매자가 거래 시간을 등록하면 구매할 수 있어요.",
};

// 같은 요청 안에서 두 상품의 시간이 겹친 경우
const REASON_TEXT = {
  DUPLICATE_IN_REQUEST: "같은 판매자와 같은 시간에 거래하는 상품이 함께 선택돼 있어요. 한 상품의 거래 시간을 바꿔 주세요.",
  ALREADY_BOOKED: "그 사이 다른 사람이 먼저 예약했어요.",
};

// 시간을 다시 골라야 하는 에러
export const TIME_ERRORS = new Set(["PAST_TIME_BLOCK", "BOOKING_NOT_AVAILABLE", "BOOKING_CONFLICT"]);

// productName 을 주면 "‘상품명’: " 을 앞에 붙임
export const toOrderErrorMessage = (error, productName) => {
  const base = toErrorMessage(error);
  if (!error?.code) return base;
  const reason = REASON_TEXT[error.details?.reason];
  const step = reason ?? NEXT_STEP[error.code];
  const text = step ? `${base} ${step}` : base;
  return productName ? `*‘${productName}’: ${text.replace(/^\*/, "")}` : text;
};

// 실패한 상품의 cartKey (장바구니 주문일 때)
//   items: 주문 요청에 보낸 순서 그대로의 목록 (index 로 찾음)
export const failedCartKeys = (error, items = []) => {
  const { index, cartKey, conflictWith } = error?.details ?? {};
  const keys = new Set();
  if (cartKey) keys.add(cartKey);
  else if (Number.isInteger(index) && items[index]?.cartKey) keys.add(items[index].cartKey);
  if (Number.isInteger(conflictWith) && items[conflictWith]?.cartKey) keys.add(items[conflictWith].cartKey);
  return [...keys];
};
