# 🏃‍♂️ FitMap 프로젝트 실행 가이드

## 📋 사전 준비

- Node.js 18+ 설치
- Python 3.8+ 설치
- MySQL 데이터베이스 (Railway 호스팅)

## 🚀 설치 및 실행 방법

### 1. 프로젝트 클론
```bash
git clone <repository-url>
cd total
```

### 2. 전체 설치 및 실행 (한 번에!)

```bash
# 루트에서 모든 패키지 설치
npm install

# Python 패키지 설치
npm run install:python

# 전체 서비스 실행 (Backend + Frontend + Python AI)
npm start
```

**또는 개별 실행:**

### Backend만 실행
```bash
cd backend
npm install
npm run dev
```

### Python AI 서비스만 실행
```bash
cd fitmap_ai
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Frontend만 실행
```bash
cd frontend
npm install
npm run dev
```

## 🌐 접속 주소

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Python AI API**: http://localhost:8000

## ⚠️ 문제 해결

### 500 Internal Server Error 발생 시

1. **Backend 서버가 실행 중인지 확인**
   ```bash
   # backend 폴더에서
   npm run dev
   ```

2. **Python 서비스가 실행 중인지 확인**
   ```bash
   # fitmap_ai 폴더에서
   uvicorn main:app --reload --port 8000
   ```

3. **환경 변수 확인**
   - `backend/.env` 파일이 존재하는지 확인
   - `.env.ex`를 `.env`로 복사했는지 확인

4. **데이터베이스 연결 확인**
   ```bash
   # backend 폴더에서
   npx prisma studio
   ```

### 포트가 이미 사용 중일 때

```bash
# 포트 확인 및 종료 (Windows)
netstat -ano | findstr :3000
netstat -ano | findstr :8000
taskkill /PID <프로세스ID> /F
```

## 📦 프로젝트 구조

```
total/
├── backend/          # Express.js API 서버
├── frontend/         # Vue.js 프론트엔드
├── fitmap_ai/        # FastAPI 운동/음악 추천 서비스
└── package.json      # 루트 패키지 (통합 실행용)
```

## 🔑 주요 기능

- 사용자 인증 (회원가입/로그인)
- 운동 계획 및 기록
- AI 운동 추천
- 음악 추천 (Deezer API)
- 스트레칭 가이드
- 주변 체육시설 지도
- 날씨 정보
- 채팅 기능

## 📧 문의

문제가 해결되지 않으면 팀원에게 문의하세요!
