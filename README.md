# FitMap - 운동 추천 & 시설 추천 앱

공모전 프로젝트: 운동 추천 및 운동 시설 추천 애플리케이션

## 📁 프로젝트 구조

```
total-main/
├── backend/          # 백엔드 서버 (Node.js + Express + Prisma)
│   ├── src/
│   │   ├── controllers/    # 컨트롤러 (비즈니스 로직)
│   │   ├── middleware/     # 미들웨어 (인증 등)
│   │   ├── routes/         # 라우터 (API 엔드포인트)
│   │   └── prismaClient.js # Prisma 클라이언트
│   ├── prisma/       # Prisma 스키마
│   ├── public/       # 정적 파일 (프론트엔드 빌드 결과물)
│   └── server.js     # 서버 진입점
│
├── frontend/         # 프론트엔드 (Vue 3 + Vite + TailwindCSS)
│   ├── src/
│   │   ├── components/     # Vue 컴포넌트
│   │   ├── views/          # 페이지 뷰
│   │   ├── router/         # Vue Router 설정
│   │   └── assets/         # 정적 리소스
│   └── docs/         # 문서
│
└── package.json      # 루트 스크립트 (빌드 & 실행)

```

## 🚀 시작하기

### 전체 프로젝트 실행

```bash
npm install
npm start
```

이 명령어는 다음을 순차적으로 실행합니다:
1. 프론트엔드 빌드
2. 빌드 결과물을 backend/public으로 복사
3. 백엔드 서버 시작 (포트 3000)

### 개별 실행

#### 백엔드만 실행
```bash
cd backend
npm install
npm run dev  # 개발 모드 (nodemon)
# 또는
npm start    # 프로덕션 모드
```

#### 프론트엔드만 실행
```bash
cd frontend
npm install
npm run dev  # 개발 서버
```

## 🛠 기술 스택

### Backend
- Node.js 20+
- Express.js
- Prisma ORM
- MySQL (Railway)
- JWT 인증

### Frontend
- Vue 3
- Vite
- Vue Router
- TailwindCSS

## 📝 주요 기능

- 회원가입/로그인
- 날씨 정보 조회
- 운동 시설 정보 조회
- 운동 추천 (예정)
- 시설 추천 (예정)

## 📌 환경 변수

백엔드 `.env` 파일 필요:
```env
DATABASE_URL="mysql://..."
JWT_SECRET="..."
KMA_API_KEY="..."
PUBLIC_DATA_API_KEY="..."
```

포트: 3000
