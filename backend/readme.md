# Happniss Factory – Backend API

운동 추천 & 운동 시설 추천 앱의 **백엔드 서버**입니다.  
Node.js + Express + Prisma + MySQL(Railway)를 사용해서 실제 서비스 환경을 기준으로 만들었습니다.

지금까지 구현된 기능:

- 회원가입
- 로그인 (JWT 발급)
- 내 정보 조회 (`/auth/me`, JWT 필요)

---

## 🧱 기술 스택 (Tech Stack)

### Backend
- **Node.js 20+**
- **Express.js** – HTTP 서버 & 라우팅
- **Prisma ORM** – MySQL 접근용 ORM
- **JWT (jsonwebtoken)** – 로그인 토큰 발급/검증
- **bcrypt** – 비밀번호 해시(암호화)
- **dotenv** – 환경변수 관리
- **cors** – CORS 허용

### Database
- **MySQL (Railway)** – 실제 배포 DB

### 개발/테스트 도구
- **Thunder Client / Postman** – API 테스트용 툴
- **nodemon** – 코드 변경 시 서버 자동 재시작

---

## 📁 폴더 구조 & 각 파일 역할

현재 `backend/` 기준 구조:

```bash
backend/
├── prisma/
│   └── schema.prisma          # DB 구조(모델) 정의 파일 (Prisma용)
├── src/
│   ├── controllers/           # 컨트롤러 (비즈니스 로직)
│   │   └── authController.js  # 인증 관련 컨트롤러
│   ├── middleware/           # 미들웨어
│   │   └── authMiddleware.js  # JWT 인증 미들웨어
│   ├── routes/               # 라우터 (API 엔드포인트)
│   │   ├── auth.js           # 인증 라우터
│   │   ├── weather.js         # 날씨 API 라우터
│   │   └── facilities.js      # 시설 API 라우터
│   └── prismaClient.js       # Prisma 클라이언트 생성/공유
├── public/                   # 정적 파일 (프론트엔드 빌드 결과물)
├── .env                      # DB URL, JWT_SECRET 등 환경변수
├── package.json              # 프로젝트 설정, 스크립트, 의존성
├── package-lock.json
└── server.js                 # Express 앱 초기화 & 라우트 연결
```

---

### 🔹 `backend/server.js` – 서버 시작점 (Entry Point)

역할:

- `dotenv.config()`로 `.env` 불러오기
- `express()` 앱 생성
- `cors`, `express.json()` 등록
- `/auth` 라우트에 `src/auth.js` 연결
- `app.listen(3000, ...)` 으로 서버 실행

핵심만 요약하면:

> “서버를 켜고, `/auth` 로 오는 요청을 `auth.js`에게 넘기는 역할”

---

### 🔹 `backend/src/prismaClient.js` – Prisma 클라이언트

역할:

- `@prisma/client`에서 `PrismaClient`를 가져와 인스턴스 생성
- 생성한 인스턴스를 **프로젝트 전역에서 재사용**하도록 export

이 파일 덕분에 여러 곳에서 DB를 쓸 때마다:

```js
import prisma from "./prismaClient.js";
```

이렇게 **같은 클라이언트**를 공유해서 사용 가능  
(매번 새로 연결 안 하고, 하나를 돌려 씀)

---

### 🔹 `backend/prisma/schema.prisma` – DB 모델 정의

역할:

- MySQL에 있는 실제 테이블 구조를 Prisma 형식으로 표현
- `npx prisma db pull` 로 Railway DB에서 스키마를 끌어와서 생성
- `users`, `workout_log`, `facility` 등 테이블이 여기 모델로 정의

예를 들어:

- `model users { ... }` → MySQL의 `users` 테이블
- `model workout_log { ... }` → 운동 기록 테이블

Prisma는 이 파일을 기준으로:

- 타입이 있는 클라이언트(@prisma/client)를 자동 생성
- `prisma.users.findUnique(...)` 같은 타입 안전한 쿼리를 지원

---

### 🔹 `backend/src/routes/auth.js` – 인증 관련 라우트 (회원가입/로그인)

역할:

- `express.Router()`를 사용해 `/auth` 하위 라우트를 정의
- **회원가입**: `POST /auth/register` → `controllers/authController.js`의 `register` 함수
- **로그인**: `POST /auth/login` → `controllers/authController.js`의 `login` 함수

구조:
- 라우터는 요청을 받아서 적절한 컨트롤러 함수로 위임
- 실제 비즈니스 로직은 `controllers/authController.js`에 구현

---

### 🔹 `backend/src/middleware/authMiddleware.js` – JWT 인증 미들웨어

역할:

- 모든 “로그인 이후 전용 API” 앞에 껴서 **토큰 검증**을 수행
- HTTP Header의 `Authorization: Bearer <token>` 확인
- JWT 토큰이 유효하면:
  - `jwt.verify()`로 디코드
  - `req.user`에 디코드 결과 저장 (ex: `{ userId: 5, iat: ..., exp: ... }`)
  - `next()` 호출 → 실제 라우터 로직으로 넘어감
- 토큰이 없거나 유효하지 않으면:
  - `401 Unauthorized` 응답 반환

쉽게 말해:

> “로그인 되었는지 확인하는 문지기”

---

### 🔹 `.env` – 환경변수

역할:

- 민감 정보(비밀번호/토큰 키/DB URL)를 코드에 직접 쓰지 않고 여기서 관리
- `dotenv`가 서버 시작 전에 이 파일 내용들을 `process.env`에 주입

현재 사용 중인 키:

```env
DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/railway"
JWT_SECRET="랜덤하면서_길게_아무거나_직접정한값"
```

---

### 🔹 `package.json` – 스크립트 & 의존성

핵심 부분:

```json
"scripts": {
  "dev": "nodemon server.js",
  "start": "node server.js"
}
```

- `npm run dev` → 코드 변경 시 자동 재시작 (개발용)
- `npm start` → 프로덕션 실행용

의존성 목록에는:

- `express`, `cors`, `dotenv`, `jsonwebtoken`, `bcrypt`, `@prisma/client`
- devDependencies로 `prisma`, `nodemon`

---

## 🔧 설치 & 실행 방법

### 1️⃣ 패키지 설치

```bash
npm install
```

### 2️⃣ Prisma 클라이언트 생성

```bash
npx prisma generate
```

> `schema.prisma` 기준으로 `@prisma/client`를 생성합니다.

### 3️⃣ 개발 서버 실행

```bash
npm run dev
```

콘솔에 아래가 뜨면 성공:

```bash
🚀 Server running on port 3000
```

---

## 🔐 환경 변수 설정 (.env)

`backend/.env` 파일을 만들고, DB와 JWT 키를 설정합니다.

```env
DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/railway"
JWT_SECRET="아무튼_남들이_모르는_랜덤문자열"
```

- `DATABASE_URL`은 Railway에서 발급받은 MySQL 접속 URL
- `JWT_SECRET`은 JWT 서명용 비밀키 (직접 정함)

---

## 📌 API 상세

### 1) 회원가입 – `POST /auth/register`

#### 요청 (JSON)

```json
{
  "email": "test@test.com",
  "password": "1234",
  "username": "홍길동"
}
```

#### 동작

- `email` 중복 여부 확인 (`prisma.users.findUnique`)
- 비밀번호를 `bcrypt`로 해시 후 DB에 저장
- 새로 생성된 `user_id`를 응답으로 반환

#### 응답 (성공)

```json
{
  "message": "회원가입 성공!",
  "userId": 5
}
```

---

### 2) 로그인 – `POST /auth/login`

#### 요청 (JSON)

```json
{
  "email": "test@test.com",
  "password": "1234"
}
```

#### 동작

1. `email`로 사용자 조회
2. 사용자가 없으면 400 + `"존재하지 않는 이메일입니다."`
3. 있으면 `bcrypt.compare()`로 비밀번호 비교
4. 일치하면 JWT 토큰 생성:

```js
jwt.sign(
  { userId: user.user_id },
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);
```

#### 응답 (성공)

```json
{
  "message": "로그인 성공!",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6..."
}
```

이 `token`이 이후 요청에서 로그인 증명용으로 사용됨.

---

### 3) 내 정보 조회 – `GET /auth/me` (JWT 필요)

#### 헤더

```http
Authorization: Bearer {JWT_TOKEN}
```

#### 동작

1. `authMiddleware`가 `Authorization` 헤더 확인
2. JWT 검증 후 `req.user.userId`를 세팅
3. `users` 테이블에서 해당 유저 조회
4. email, username, created_at 정도를 리턴

#### 응답 (성공)

```json
{
  "message": "내 정보 조회 성공!",
  "user": {
    "user_id": 5,
    "email": "test@test.com",
    "username": "홍길동",
    "created_at": "2025-11-13T10:20:00.000Z"
  }
}
```

---

## 🧪 Thunder Client / Postman 테스트 가이드

### ✅ 1) 회원가입

- **Method:** `POST`
- **URL:** `http://localhost:3000/auth/register`
- **Body (JSON):**
  ```json
  {
    "email": "test@test.com",
    "password": "1234",
    "username": "홍길동"
  }
  ```

### ✅ 2) 로그인 (토큰 받기)

- **Method:** `POST`
- **URL:** `http://localhost:3000/auth/login`
- **Body (JSON):**
  ```json
  {
    "email": "test@test.com",
    "password": "1234"
  }
  ```

응답에 `token` 필드가 있음 → 이 값 복사

### ✅ 3) 내 정보 조회 (`/auth/me`)

- **Method:** `GET`
- **URL:** `http://localhost:3000/auth/me`
- **Headers:**
  - Key: `Authorization`
  - Value: `Bearer 복사한_토큰값`

Thunder Client에서는:

- **Auth 탭 → Bearer Token 선택 → Token 입력**
- 또는 Headers 탭에 직접:

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 🔐 인증 플로우 정리

1. 유저가 `/auth/register` 로 회원가입
2. `/auth/login`으로 로그인 → 서버에서 JWT 토큰 발급
3. 클라이언트(앱/프론트)는 이 JWT를 로컬 저장소 등에 저장
4. 이후 API 요청할 때마다:
   - `Authorization: Bearer <token>` 헤더를 붙여 보냄
5. 서버는 `authMiddleware`로 토큰 검증:
   - 유효 → `req.user`에 userId 담아서 다음 라우트로 넘김
   - 무효/없음 → 401 응답

---

## 🎯 다음 해야 할 일 (코드 설명 없이 할 일만 나열)

이제 **인증 기초는 완성**되었으니, 다음 작업들은 아래 순서로 진행 가능:

1. **유저 프로필 수정 API**
   - 닉네임(username), 선호 카테고리(preferred_categories) 수정
   - 비밀번호 변경(기존 비밀번호 검증 후 변경)

2. **운동 로그 작성 API**
   - `POST /workout/log`
   - 로그인된 유저가 날짜, 운동 종류(type_id), 운동 시간(duration), 사용 시설(facility_id) 등을 기록

3. **운동 로그 조회 API**
   - `GET /workout/list`
   - 특정 날짜 / 기간별로 운동 기록 조회

4. **운동 요약(Workout Summary) 조회 API**
   - 하루 단위 총 운동 시간, 칼로리, 목표 달성 여부 등 반환

5. **시설 추천/운동 추천 API의 기초 엔드포인트 제작**
   - ML 담당이 만든 추천 결과를 받아와서 응답하는 라우트만 먼저 설계
   - 예: `GET /recommend/workout`, `GET /recommend/facility`

6. **프론트엔드와 연동 시 필요한 CORS 설정/도메인 정리**
   - 실제 앱(WebView)에서 호출할 도메인 기준으로 CORS 정리

7. **Railway 또는 다른 호스팅에 서버 배포**
   - 현재 Express 서버를 Railway 같은 곳에 올려서 항상 켜진 상태로 만들기
   - `.env`는 배포 환경에 맞게 설정

---
