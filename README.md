<div align="center">

<img src="docs/images/main.png" width="85%" alt="Emade 메인 화면" />

# 🧶 Emade

### 취미가 작품이 되는 순간, 이화인의 핸드메이드 마켓

이화여대 학생들이 직접 만든 작품을 사고팔고,<br/>
캠퍼스 안에서 **1:1 직거래 시간을 예약**하는 핸드메이드 마켓 웹 서비스

`2026-2 오픈SW플랫폼` · `Team OSORI` · `2026.11 ~ 2026.12`

<br/>

<img src="https://skillicons.dev/icons?i=react,vite,css,python,flask,firebase,git,github,figma,notion&theme=light" alt="tech stack icons" />

</div>

<br/>

## 📌 목차

| | | |
| --- | --- | --- |
| [🌱 프로젝트 소개](#-프로젝트-소개) | [✨ 주요 기능](#-주요-기능) | [🖼️ 화면 구성](#️-화면-구성) |
| [🛠️ 기술 스택](#️-기술-스택) | [🧭 시스템 구조](#-시스템-구조) | [🔍 핵심 구현](#-핵심-구현) |
| [📡 API 개요](#-api-개요) | [🗂️ 데이터 구조](#️-데이터-구조) | [📁 폴더 구조](#-폴더-구조) |
| [🚀 실행 방법](#-실행-방법) | [🤝 협업 방식](#-협업-방식) | [👥 팀원](#-팀원) |

<br/>

## 🌱 프로젝트 소개

교내에는 뜨개, 자수, 비즈, 도예처럼 취미로 작품을 만드는 학생이 많지만, 이를 거래할 곳은 개인 SNS나 단톡방 정도였습니다.<br/>
**Emade**는 이화인 인증 계정으로만 가입할 수 있는 핸드메이드 거래 공간입니다.

<table>
  <tr align="center">
    <td width="33%"><h3>🎓</h3><b>교내 인증</b><br/><sub><code>@ewha.ac.kr</code> · <code>@ewhain.net</code><br/>메일로만 가입</sub></td>
    <td width="33%"><h3>🗓️</h3><b>배송 없는 직거래</b><br/><sub>판매자의 거래 가능 시간 중<br/>30분 단위로 예약</sub></td>
    <td width="33%"><h3>⭐</h3><b>믿을 수 있는 기록</b><br/><sub>거래를 마친 구매자만 리뷰,<br/>판매 실적은 랭킹에 반영</sub></td>
  </tr>
</table>

<br/>

## ✨ 주요 기능

<table>
  <tr>
    <th width="33%">🛍️ 구매자</th>
    <th width="33%">🧵 판매자</th>
    <th width="33%">🏠 공통</th>
  </tr>
  <tr valign="top">
    <td>
      • 카테고리·상품명·태그 검색<br/>
      • 최근 검색어 저장<br/>
      • 찜하기, 판매자 팔로우<br/>
      • 장바구니에 시간·장소 정해 담기<br/>
      • <b>여러 건 한 번에 예약</b><br/>
      • 거래 일정 캘린더, 거래 내역 확인서<br/>
      • 사진 리뷰 작성, 도움돼요
    </td>
    <td>
      • 상품 등록·수정·삭제<br/>
      &nbsp;&nbsp;(사진 최대 10장, 태그, 거래 장소)<br/>
      • <b>주간 거래 가능 시간</b> 등록<br/>
      • 특정 날짜 시간 막기<br/>
      • 새 예약 알림 (메뉴 <code>!</code>)<br/>
      • 거래 취소·확정<br/>
      • 리뷰에 판매자 답글
    </td>
    <td>
      • 인기 상품 랭킹<br/>
      &nbsp;&nbsp;(전날의 찜·판매 점수)<br/>
      • 인기 판매자 랭킹<br/>
      &nbsp;&nbsp;(누적 판매 수)<br/>
      • 검색 기록 기반 추천 상품<br/>
      • 마이페이지 요약<br/>
      &nbsp;&nbsp;(일정·찜·상품·주문·리뷰 수)<br/>
      • 프로필 사진·닉네임 변경
    </td>
  </tr>
</table>

<br/>

## 🖼️ 화면 구성

<!-- 캡처를 docs/images/에 넣고 파일 이름을 맞춰주세요 -->

<table>
  <tr align="center">
    <th width="50%">메인</th>
    <th width="50%">상품 상세</th>
  </tr>
  <tr align="center">
    <td><img src="docs/images/main.png" width="100%" /></td>
    <td><img src="docs/images/product_detail.png" width="100%" /></td>
  </tr>
  <tr align="center">
    <th>거래 시간 예약</th>
    <th>나의 거래 일정</th>
  </tr>
  <tr align="center">
    <td><img src="docs/images/schedule_modal.png" width="100%" /></td>
    <td><img src="docs/images/mypage_schedule.png" width="100%" /></td>
  </tr>
  <tr align="center">
    <th>리뷰 목록</th>
    <th>랭킹</th>
  </tr>
  <tr align="center">
    <td><img src="docs/images/review_list.png" width="100%" /></td>
    <td><img src="docs/images/ranking.png" width="100%" /></td>
  </tr>
</table>

<br/>

## 🛠️ 기술 스택

<table>
  <tr align="center">
    <th width="25%">💻 Frontend</th>
    <th width="25%">⚙️ Backend</th>
    <th width="25%">🗄️ Database · Storage</th>
    <th width="25%">🤝 Collaboration</th>
  </tr>
  <tr align="center" valign="top">
    <td>
      <img src="https://skillicons.dev/icons?i=react,vite,css" /><br/><br/>
      React 19<br/>React Router 7<br/>Vite<br/>CSS Modules
    </td>
    <td>
      <img src="https://skillicons.dev/icons?i=python,flask" /><br/><br/>
      Python<br/>Flask 3<br/>Flask-CORS<br/>python-dotenv
    </td>
    <td>
      <img src="https://skillicons.dev/icons?i=firebase" /><br/><br/>
      Firebase Realtime Database<br/>(firebase_admin)<br/>로컬 이미지 저장
    </td>
    <td>
      <img src="https://skillicons.dev/icons?i=git,github,figma,notion" /><br/><br/>
      Git · GitHub<br/>Figma<br/>Notion<br/>dbdiagram.io
    </td>
  </tr>
</table>

<br/>

## 🧭 시스템 구조

```mermaid
flowchart LR
    U["🧑 브라우저"] --> F["React (Vite)<br/>:5173"]
    F -- "/api/* 프록시" --> R

    subgraph Flask[":5000 Flask"]
        R["routes<br/>(Blueprint)"] --> S["services<br/>(비즈니스 로직)"]
        S --> T["utils<br/>인증 · 응답 · 시간 · 락 · 이미지"]
    end

    S --> DB[("Firebase<br/>Realtime Database")]
    S --> IMG[("backend/images")]
```

- 프론트는 JSON API만 호출하고, 화면은 모두 React가 그립니다.
- Flask는 기능별 Blueprint(`routes/`)가 요청·응답을 맡고, 로직과 DB 접근은 `services/`에 모았습니다.
- 모든 API는 같은 응답 형식을 사용합니다.

```json
{ "success": true, "data": { } }
{ "success": false, "error": { "code": "LOGIN_REQUIRED", "message": "*로그인이 필요한 기능입니다." } }
```

<br/>

## 🔍 핵심 구현

### 🖥️ Frontend

**1. 하나의 Card 컴포넌트로 모든 상품 카드 통일**

메인, 상품 목록, 찜 목록, 마이페이지, 검색 추천 상품이 모두 같은 `Card` 컴포넌트를 씁니다. `variant` 옵션만 바꿔서 판매자 프로필 유무, 작은 카드, 가로형 카드를 표현합니다.

```jsx
<Card product={product} />                       // 기본 (판매자 프로필 포함)
<Card product={product} variant="noProfile" />   // 판매자 없음
<Card product={product} variant="sm" />          // 작은 카드 (검색 추천 상품)
<Card product={product} variant="horizontal" />  // 가로형
```

찜 버튼도 카드 안에 있어서, 상세 페이지에 들어가지 않고 바로 찜할 수 있습니다.

**2. 공통 API 클라이언트와 로그인 상태 관리**

모든 서버 요청은 `api/client.js`의 `request()` 하나를 거칩니다.

- `credentials: "include"`로 Flask 세션 쿠키를 항상 함께 보내, 페이지를 이동해도 로그인이 유지됩니다.
- 일반 요청은 JSON으로, 사진 업로드는 `FormData` 그대로 보냅니다.
- `success: true`면 `data`만 돌려주고, 실패·네트워크 오류·잘못된 응답은 상태 코드별 한글 문구를 담은 에러로 바꿔 던집니다.
- 서버가 `LOGIN_REQUIRED`를 주면 이벤트를 보내고, `AuthProvider`가 받아서 로그인 상태를 초기화하고 로그인 화면으로 보냅니다.

**3. 30분 단위 거래 시간 선택 UI**

판매자는 요일별 주간 시간을 등록하고, 달력에서 날짜를 눌러 그날만 막을 수 있습니다. 시간 버튼은 **가능 · 막음 · 예약됨 · 지난 시간 · 주간 미설정**을 색으로 구분하고, 예약된 칸과 지난 칸은 비활성화합니다.
구매자 쪽도 판매자가 연 시간만 고를 수 있게 화면에서 먼저 막고, 최종 검증은 서버가 다시 합니다.

**4. 서버 상태값으로 그리는 거래 내역**

거래 상태마다 페이지를 따로 만들지 않고, 서버가 내려주는 `displayStatus`에 따라 한 컴포넌트에서 버튼을 바꿉니다.

| displayStatus | 보이는 버튼 |
| :---: | --- |
| `UPCOMING` | 취소하기 |
| `AWAITING_CONFIRM` | 거래 확정하기 |
| `COMPLETED` | 리뷰쓰기 / 리뷰보러가기 |
| `CANCELED` | 다시담기 (구매자) |

버튼을 누르면 실행 전에 주문을 다시 조회해 서버의 `actions`(`canCancel`, `canComplete`)로 한 번 더 확인합니다.

**5. 새로고침 없는 새 예약 알림**

- 마이페이지 메뉴는 `GET /badges/me`로 `!`를 표시하고, 달력은 주문마다 있는 `isNew`로 날짜에 `!`와 `New`를 표시합니다.
- 나의 거래 일정에 들어가면 `PATCH /badges/me/schedule`로 확인 사실을 저장하고, 커스텀 이벤트로 **메뉴 알림만 다시 불러옵니다.**
- 지금 보고 있는 달력의 표시는 남겨서, 어느 날짜에 예약이 들어왔는지 확인할 수 있습니다.

**6. CSS Modules와 공통 디자인 변수**

컴포넌트마다 `*.module.css`를 써서 클래스 이름 충돌을 막고, 색상·간격은 `styles/variable.css`의 공통 변수로 맞춰 페이지 간 디자인을 통일했습니다.

### ⚙️ Backend

**1. 공통 인증과 응답 형식**

- Firebase Auth 없이 **Flask session**으로 로그인을 직접 구현했습니다. 비밀번호는 해시로 저장하고, 이화여대 메일만 가입할 수 있습니다.
- 로그인이 필요한 API에는 `@login_required` 한 줄만 붙이면 되도록 데코레이터로 만들어, 세 명의 백엔드 담당자가 같은 방식으로 썼습니다.
- service에서 `raise AppError(404, "REVIEW_NOT_FOUND", "*리뷰를 찾을 수 없습니다.")`처럼 던지면, `app.py`의 에러 핸들러가 공통 실패 응답으로 바꿉니다.

```python
@users_bp.route("/me", methods=["GET"])
@login_required
def my_summary():
    ...
```

**2. 판매자 단위 30분 예약 장부**

거래 가능 시간은 상품이 아니라 **판매자 단위**로 관리합니다.

- 예약이 생기면 `sellerBookings/{판매자}/{yyyyMMdd_HHmm}`에 주문 ID를 기록합니다. 한 경로에는 값이 하나뿐이라, 같은 판매자의 같은 30분 칸은 **모든 상품·장소를 통틀어 1건만** 예약됩니다.
- 구매자에게 보이는 가능 시간은 `주간 시간 − 막은 시간 − 예약된 칸 − 지난 시각`으로, 저장하지 않고 조회할 때 계산합니다 (오늘부터 30일).
- 예약이 있는 칸은 판매자가 막을 수 없습니다 (`409 RESERVED_BLOCK`).

**3. 동시성 제어 — Lock + Multi-path update**

판매자와 구매자가 N:N으로 참여하고, 한 사람이 둘 다 될 수 있어서 동시성 처리가 필수였습니다.

- 재고 차감, 예약 칸 잡기, 주문 상태 변경처럼 "확인하고 쓰는" 작업은 모두 공용 `order_lock`(`threading.Lock`) 안에서 처리합니다.
- 쓸 때는 관련 경로를 `db.reference().update({...})` 한 번으로 묶어, **함께 저장되거나 함께 실패**하게 했습니다. 주문은 생겼는데 재고는 그대로인 상태가 생기지 않습니다.
- 장바구니 여러 건 예약은 **전부 성공하거나 전부 실패**합니다.

```python
with order_lock:
    # 재고 · 예약 칸 검사
    db.reference().update({
        "orders/o123": {...},
        "sellerBookings/A/20261123_1400": "o123",
        "products/p7/stock": 2,
    })
```

> Flask 서버 프로세스가 1개라는 전제에서 동작합니다.

**4. 시간에 따라 바뀌는 거래 상태**

DB에는 `CONFIRMED / COMPLETED / CANCELED / FAILED`만 저장하고, 화면 상태는 조회할 때 현재 시각으로 계산합니다.

| 화면 상태 | 조건 | 가능한 행동 |
| :---: | --- | --- |
| 🕒 예정 | 거래 시각 전 | 거래 취소 |
| ⏳ 확정 대기 | 거래 시각 ~ 24시간 | 거래 확정 · 미성사 (판매자·구매자 모두) |
| ✅ 완료 | 한 명이 확정 | 리뷰 작성 |
| ❌ 실패 | 미성사, 또는 24시간 동안 확정 없음 | 조회 시 자동 처리, 재고 복구 |

- 스케줄러 없이, 24시간이 지난 주문은 누군가 조회하는 순간 실패로 바꾸고 재고를 되돌립니다.
- 재고가 0이 되면 **일시품절**, 다시 생기면 **판매중**으로 자동 전환됩니다.
- 진행 중인 거래가 있는 상품을 삭제하면 **삭제 대기**로 두었다가, 마지막 거래가 끝날 때 최종 삭제합니다.

**5. 랭킹**

- 🏆 **인기 상품** — 날짜별로 점수를 쌓습니다 (`rankingDaily/{날짜}/products`). 찜 1개 = 1점, 거래 확정 1건 = 3점. 화면에는 **전날 점수**를 보여줘서, 자정이 지나도 랭킹이 비지 않습니다.
- 🥇 **인기 판매자** — `users.soldCount`(누적 판매 수) 기준이고, 판매 수가 같으면 같은 순위입니다.

**6. 리뷰와 이미지 업로드**

- 리뷰는 거래가 완료된 본인 주문에만, 주문 1건당 1개 작성할 수 있습니다. 작성하면 리뷰·상품별 인덱스·작성자별 인덱스·주문의 리뷰 ID·상품 별점 합계와 개수, 6개 경로가 한 번에 저장됩니다.
- "도움돼요"와 팔로우는 여러 번 눌러도 숫자가 한 번만 바뀝니다.
- 사진은 공용 함수 `upload_image()`로 저장합니다. 확장자가 아니라 **파일 앞부분(매직 넘버)**으로 JPEG·PNG·GIF·WebP인지 확인하고, 10MB를 넘거나 `images/` 폴더 밖을 가리키는 경로는 거절합니다.

<br/>

## 📡 API 개요

<details>
<summary><b>영역별 엔드포인트 펼쳐보기</b></summary>

| 영역 | 주요 엔드포인트 |
| --- | --- |
| 🔐 인증 | `POST /auth/signup` · `POST /auth/login` · `POST /auth/logout` · `GET /auth/me` |
| 👤 회원·마이페이지 | `GET /users/check-email` · `GET /users/check-nickname` · `GET /users/me` · `PATCH /users/me/nickname` · `PATCH /users/me/profile-image` |
| 🤝 판매자·팔로우 | `GET /users/{uid}` · `POST·DELETE /users/{uid}/follows` |
| 🔎 검색 기록 | `GET·POST·DELETE /users/me/recent-searches` |
| 🧶 상품 | `GET·POST /products` · `GET·PATCH·DELETE /products/{pid}` · `GET /products/popular` · `GET /products/recommended` · `POST·DELETE /products/{pid}/likes` |
| 🗓️ 거래 시간 | `GET /schedules/me` · `PUT /schedules/me/weekly` · `PUT /schedules/me/exceptions/{date}` · `GET /products/{pid}/available-dates` · `GET /products/{pid}/available-blocks` |
| 🛒 장바구니 | `GET·POST·DELETE /cart-items` · `PATCH /cart-items/{key}` |
| 📦 주문 | `GET·POST /orders` · `GET /orders/{oid}` · `PATCH /orders/{oid}/cancel` · `PATCH /orders/{oid}/complete` |
| 🔔 알림 | `GET /badges/me` · `PATCH /badges/me/schedule` |
| ⭐ 리뷰 | `GET /products/{pid}/reviews` · `GET /products/{pid}/reviews/summary` · `POST /reviews` · `GET·PATCH·DELETE /reviews/{rid}` · `GET /users/me/reviews` · `POST·DELETE /reviews/{rid}/helpful` · `POST /reviews/{rid}/reply` |
| 🏆 랭킹 | `GET /rankings/sellers` |

<!-- 상세 명세(Notion) 링크가 있으면 여기에 -->

</details>

<br/>

## 🗂️ 데이터 구조

Firebase Realtime Database의 JSON 트리를 dbdiagram.io로 설계했습니다.

<p align="center">
  <img src="docs/images/erd.png" width="90%" alt="ERD" />
</p>

<details>
<summary><b>주요 경로 펼쳐보기</b></summary>
<br/>

| 경로 | 내용 |
| --- | --- |
| `users/{uid}` | 회원 정보, 팔로워·팔로잉 수, 누적 판매 수 |
| `following` · `followers` | 팔로우 관계 (양방향) |
| `products/{pid}` | 상품 정보, 장소, 태그, 찜·판매·별점 집계 |
| `userProducts` · `categoryProducts` · `tagProducts` | 찾는 방향별 상품 인덱스 |
| `likes` · `productLikes` | 찜 목록 / 찜 여부 |
| `sellerSchedules/{uid}` | 주간 거래 시간, 날짜별 막은 시간 |
| `sellerBookings/{uid}/{tradeKey}` | 30분 칸 예약 장부 |
| `carts/{uid}/{cartKey}` | 장바구니 |
| `orders/{oid}` · `userOrders` | 주문(상품·장소 스냅샷 포함), 구매·판매별 인덱스 |
| `reviews/{rid}` · `productReviews` · `userReviews` · `reviewHelpful` | 리뷰와 인덱스, 도움돼요 기록 |
| `rankingDaily/{yyyyMMdd}/products` | 날짜별 상품 랭킹 점수 |
| `searchHistories/{uid}` | 최근 검색어 |

</details>

<br/>

## 📁 폴더 구조

```text
2026_osp_emade/
├── backend/
│   ├── app.py               # Flask 앱 생성, Blueprint 등록, 공통 에러 처리, 이미지 제공
│   ├── firebase.py          # Firebase Admin 초기화
│   ├── routes/              # 기능별 Blueprint (요청·응답)
│   ├── services/            # 비즈니스 로직, DB 접근
│   ├── utils/               # 인증, 응답 형식, 예외, 시간 변환, 락, 이미지 업로드
│   ├── images/              # 업로드된 이미지
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/             # 백엔드 API 호출
│   │   ├── components/      # Header, Footer, Card, SearchBar 등 공통 컴포넌트
│   │   ├── pages/           # auth, home, product, cart, mypage, review, ranking ...
│   │   ├── hooks/           # 로그인 확인, 상품 목록, 최근 검색어 등
│   │   ├── contexts/        # 로그인 상태
│   │   ├── constants/       # 카테고리
│   │   └── styles/          # 공통 CSS 변수
│   ├── vite.config.js       # /api → Flask(5000) 프록시
│   └── package.json
└── .github/                 # Issue · PR 템플릿
```

<br/>

## 🚀 실행 방법

<details>
<summary><b>로컬 실행 방법 펼쳐보기</b></summary>

#### 요구 환경

- Python 3.13 (개발 환경 기준)
- Node.js LTS
- Firebase 프로젝트 (Realtime Database) 와 서비스 계정 키

#### ⚙️ 백엔드

```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate   /   macOS·Linux: source venv/bin/activate
pip install -r requirements.txt
```

`backend/.env`를 만들고 값을 채웁니다.

```dotenv
SECRET_KEY=임의의_긴_문자열
FIREBASE_KEY_PATH=authentication/serviceAccountKey.json
FIREBASE_DATABASE_URL=https://프로젝트ID-default-rtdb.asia-southeast1.firebasedatabase.app/
```

서비스 계정 키는 `backend/authentication/serviceAccountKey.json`에 둡니다. (깃에 올리지 않습니다)

```bash
python app.py      # http://localhost:5000
```

#### 💻 프론트엔드

```bash
cd frontend
npm ci
npm run dev        # http://localhost:5173
```

브라우저에서 `http://localhost:5173`으로 접속합니다. `/api`로 시작하는 요청은 Vite가 Flask로 넘겨줍니다.

</details>

<br/>

## 🤝 협업 방식

<table>
  <tr align="center">
    <td width="25%"><h3>📝</h3><b>Issue → Branch → PR</b><br/><sub><code>feat/{이슈번호}-{기능명}</code><br/>develop으로 PR 후 머지</sub></td>
    <td width="25%"><h3>📄</h3><b>명세 먼저</b><br/><sub>API 명세를 먼저 쓰고<br/>프론트·백 병렬 개발</sub></td>
    <td width="25%"><h3>🎨</h3><b>설계 도구</b><br/><sub>Figma 화면 설계<br/>dbdiagram.io ERD</sub></td>
    <td width="25%"><h3>📚</h3><b>문서·소통</b><br/><sub>Notion 명세·회의록<br/>카카오톡 리뷰 요청</sub></td>
  </tr>
</table>

- 커밋 메시지는 `feat` · `fix` · `refactor` · `style` · `docs` · `chore`로 통일했습니다.
- Issue·PR 템플릿으로 작업 내용과 리뷰가 필요한 부분을 정리했습니다.

<br/>

## 👥 팀원

<!-- 이름과 담당을 채워주세요. GitHub 아이디는 커밋 기록 기준 -->

<table>
  <tr>
    <th>프로필</th>
    <th>이름</th>
    <th>역할</th>
    <th>담당</th>
  </tr>
  <tr>
    <td align="center"><img src="https://github.com/leeseeyeon.png" width="60" /></td>
    <td align="center"><b>이시연</b><br/><a href="https://github.com/leeseeyeon">@leeseeyeon</a></td>
    <td align="center">Backend</td>
    <td>
      <b>[인증]</b> 회원가입·로그인 (session), 공통 <code>@login_required</code>, 공통 응답·에러 형식<br/>
      <b>[유저]</b> 마이페이지 요약, 닉네임·프로필 사진 변경, 판매자 프로필·팔로우, 인기 판매자 랭킹<br/>
      <b>[리뷰]</b> 리뷰 목록·요약·상세, 작성·수정·삭제, 도움돼요, 판매자 답글
    </td>
  </tr>
  <tr>
    <td align="center"><img src="https://github.com/moonlhi.png" width="60" /></td>
    <td align="center"><b>문윤영</b><br/><a href="https://github.com/moonlhi">@moonlhi</a></td>
    <td align="center">Frontend</td>
    <td>
      <b>[인증]</b> 로그인·회원가입 (이메일·닉네임 중복 확인, 입력 검증, 로그인 후 원래 페이지로 복귀), 로그인 상태 관리<br/>
      <b>[공통]</b> 상품 <code>Card</code> 컴포넌트, API 클라이언트 에러 판정·안내, 로그인 만료 처리<br/>
      <b>[메인·검색]</b> 메인 배너·인기 상품·추천 상품 연동, 최근 검색어 서버 연동, 검색창 추천 상품<br/>
      <b>[리뷰]</b> 리뷰 목록·상세·작성·수정 구현 및 API 연동<br/>
      <b>[거래]</b> 거래 확정 화면, 구매 완료 화면
    </td></td>
  </tr>
  <tr>
    <td align="center"><img src="https://github.com/kingdain39.png" width="60" /></td>
    <td align="center"><b>정다인</b><br/><a href="https://github.com/kingdain39">@kingdain39</a></td>
    <td align="center">Backend</td>
    <td>
      <b>[스케줄]</b> 판매자 주간 스케줄 등록, 날짜별 예외(시간 막기), 구매 가능 날짜·30분 블록 조회<br/>
      <b>[장바구니]</b> 담기·수량 변경·삭제<br/>
      <b>[주문]</b> 주문 생성·목록·상세, 거래 취소·확정·미성사 처리, 재고 차감·복구<br/>
      <b>[공통]</b> 동시 요청 잠금(lock), 시간 변환 유틸, 거래 에러 형식, 마이페이지 알림 배지 API
    </td>
  </tr>
  <tr>
    <td align="center"><img src="https://github.com/profobbb.png" width="60" /></td>
    <td align="center"><b>박채윤</b><br/><a href="https://github.com/profobbb">@profobbb</a></td>
    <td align="center">Frontend</td>
    <td>
      <b>[마이페이지]</b> 내 정보, 거래일정, 찜 목록, 내가 등록한 상품, 작성한 리뷰 페이지 구현 및 API 연동<br/>
      <b>[거래 관리]</b> 구매·판매 거래 내역 및 거래 내역 확인서 구현, 거래 상태별 버튼·UI 조건부 렌더링<br/>
      <b>[알림]</b> 신규 판매 예약 및 거래 확정 대기 알림 표시, 일정 확인에 따른 알림 상태 동기화
    </td>
  </tr>
  <tr>
    <td align="center"><img src="https://github.com/Ahyun26.png" width="60" /></td>
    <td align="center"><b>김아현(팀장)</b><br/><a href="https://github.com/Ahyun26">@Ahyun26</a></td>
    <td align="center">Backend</td>
    <td>
      <b>[상품]</b> 상품 등록·조회·수정·삭제 API, 재고·판매 상태 관리, 거래 장소 관리, 이미지 업로드<br/>
      <b>[찜·검색]</b> 찜 등록·취소·목록 조회, 상품 검색·필터·정렬, 최근 검색어 저장·삭제<br/>
      <b>[랭킹·추천]</b> 찜·판매 점수 기반 인기 상품 랭킹, 최근 검색어 기반 상품 추천<br/>
      <b>[발표 시연]</b> 시연용 거래 시간 도착 API 구현, 거래 내역 확인서 버튼 연동
    </td>
  </tr>
  <tr>
    <td align="center"><img src="https://github.com/kuna051015.png" width="60" /></td>
    <td align="center"><b>김유나</b><br/><a href="https://github.com/kuna051015">@kuna051015</a></td>
    <td align="center">Frontend</td>
    <td>
      <b>[공통 컴포넌트]</b> Header·Footer·Layout 구현, Header 검색창 SearchBar 연결<br/>
      <b>[상품]</b> 상품 목록(필터·정렬)·상세(수량·구매)·등록·수정 폼(사진·태그·거래 장소) 구현 및 API 연동<br/>
      <b>[장바구니]</b> 거래 시간·장소 선택 모달, 주문 불가 상품 처리 및 실패 안내<br/>
      <b>[판매자·랭킹]</b> 판매자별 상품 페이지, 인기 상품·판매자 랭킹(동순위 표시)
    </td>
  </tr>
</table>

<br/>

<p align="center">
  <sub>2026-2 오픈SW플랫폼 · Team OSORI 🦡</sub>
</p>
