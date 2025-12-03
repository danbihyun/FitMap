# FitMap - 운동 기록·시설 조회 앱

모바일 웹뷰 기반의 운동 기록 및 시설 조회 애플리케이션

## 🛠️ 기술 스택

### Frontend
- **Framework**: Vue 3 + Vite
- **Router**: Vue Router 4
- **Styling**: CSS3 (모바일 반응형)
- **Maps API**: Kakao Maps
- **HTTP Client**: Fetch API, Axios

### Backend
- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js
- **Database**: Prisma + MySQL
- **API**: RESTful

### External APIs
- **Kakao Maps API**: 지도 표시, 로컬 검색
- **공공데이터포털 체육시설 API**: 전국 시설 정보 조회

## 📁 프로젝트 구조

```
total/
├── frontend/                  # Vue3 + Vite 프론트엔드
│   ├── src/
│   │   ├── views/
│   │   │   ├── FacilityMap.vue      # 지도 페이지 (메인)
│   │   │   ├── DashboardView.vue    # 홈 페이지
│   │   │   ├── Records.vue          # 기록 페이지
│   │   │   ├── Chatbot.vue          # 챗봇 페이지
│   │   │   ├── Profile.vue          # 프로필 페이지
│   │   ├── components/
│   │   │   └── BottomNav.vue        # 하단 네비게이션
│   │   ├── assets/
│   │   │   ├── css/
│   │   │   │   ├── facilityMap.css  # 지도 스타일
│   │   │   │   └── bottomNav.css    # 네비게이션 스타일
│   │   │   └── icons/               # SVG 아이콘들
│   │   ├── router/
│   │   │   └── index.js             # 라우터 설정
│   │   ├── App.vue
│   │   └── main.js
│   ├── index.html                   # Kakao Maps SDK 로드
│   └── package.json
│
├── backend/                   # Node.js + Express 백엔드
│   ├── src/
│   │   ├── routes/
│   │   │   └── facilities.js        # 시설 API 라우터
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── validators/
│   │   └── app.js
│   ├── prisma/
│   │   └── schema.prisma
│   ├── package.json
│   ├── server.js
│   └── .env                         # 환경 변수
│
└── fitmap_ai/                 # Python 백엔드 (추가 서비스)
```

## 🚀 시작하기

### 1. 환경 설정

#### Backend 환경변수 설정 (.env)
```bash
# Database
DATABASE_URL="mysql://user:password@host/dbname"

# JWT
JWT_SECRET="your_secret_key"

# 공공데이터 API
PUBLIC_DATA_API_KEY=f66afd4f73c17cf772cff6bf3fa5d2c1ced8cc87b316451ff889c4f4641b4cb4

# Kakao Maps
KAKAO_REST_API_KEY=e0e699d451a1354fe49775ae1bd795f8
```

#### Frontend 환경변수 설정 (.env)
```bash
VITE_API_URL=http://localhost:3000
VITE_KAKAO_JS_KEY=84acc9948fcdf1873b66974cabcae962
VITE_KAKAO_REST_KEY=e0e699d451a1354fe49775ae1bd795f8
```

### 2. Backend 설치 및 실행

```bash
cd backend
npm install
npm run dev
```

### 3. Frontend 설치 및 실행

```bash
cd frontend
npm install
npm run dev
```

브라우저에서 `http://localhost:5173` 접속

## 🗺️ 주요 기능

### 1️⃣ 지도 페이지 (FacilityMap.vue)

**지도 표시**
- Kakao Maps API를 이용한 대화형 지도
- 아이폰 393×852 사이즈 기준 모바일 최적화
- PC에서도 모바일 비율로 중앙 정렬

**시설 표시**
- 공공데이터 체육시설: 파란색 마커
- Kakao Local 검색 결과: 기본 마커
- 즐겨찾기 시설: 빨간색 마커

**상호작용**
- 지도 클릭 → 상세정보 BottomSheet 닫기
- 지도 이동 (idle) → 현재 중심 기준으로 시설 자동 조회
- 마커 클릭 → 시설 상세정보 표시

**기능**
- 검색: 시설명/주소로 검색
- 내 위치: GPS 기반 현위치로 이동
- 목록보기: 지도↔목록 토글 전환
- 즐겨찾기: ★ 버튼으로 저장/해제 (로컬스토리지)

### 2️⃣ 하단 네비게이션 (BottomNav.vue)

**라우트**
- 🏠 홈 (`/dashboard`)
- 📝 기록 (`/records`)
- 🗺️ 지도 (`/map`)
- 💬 챗봇 (`/chatbot`)
- 👤 마이페이지 (`/profile`)

**스타일**
- 피그마 디자인 동일 색상: #A8E0D0
- 높이: 78px
- 곡률: 22px (top radius)
- 활성 페이지 아이콘: 자동 fill 전환
- Safe Area 대응

### 3️⃣ 즐겨찾기 기능

- 로컬스토리지에 저장
- 시설 카드의 ★ 버튼으로 추가/삭제
- BottomSheet에서 즐겨찾기 목록 확인 가능

## 📡 API 엔드포인트

### GET `/api/facilities/all`

전국 체육시설 조회 (공공데이터 API)

**Response:**
```json
{
  "count": 1234,
  "facilities": [
    {
      "id": "facility_1",
      "name": "OO 헬스장",
      "addr": "서울시 강남구 ...",
      "gu": "강남구",
      "category": "헬스장",
      "lat": 37.123456,
      "lng": 126.789012,
      "tel": "02-1234-5678",
      "rawData": { ... }
    }
  ]
}
```

## 🎨 디자인 가이드

### 색상
- **Primary**: #A8E0D0 (라이트 민트)
- **Dark**: #89D5C9 (다크 민트)
- **Text**: #1a1a1a (검정)
- **Text Secondary**: #6b7a89 (회색)

### 타이포그래피
- **제목**: 700 weight, 16-28px
- **본문**: 400 weight, 12-14px
- **라벨**: 600 weight, 11-13px

### 컴포넌트
- **BottomSheet**: border-radius 22px, 드래그 핸들
- **버튼**: 8px border-radius, 활성 상태 시각화
- **마커**: Kakao Maps 기본 마커 이미지

## 🔧 주요 개선사항

### Backend
- ✅ 공공데이터 API 정규화 (GPS 좌표 파싱)
- ✅ 시설 데이터 캐싱
- ✅ 에러 처리 강화

### Frontend
- ✅ 완전한 Kakao Maps 통합
- ✅ 지도 idle 이벤트로 자동 갱신
- ✅ 목록보기↔지도보기 토글
- ✅ 모바일 반응형 CSS 최적화
- ✅ Safe Area 대응
- ✅ 드래그 가능한 BottomSheet

## 📱 모바일 최적화

- **뷰포트**: max-width 430px (아이폰 기준)
- **하단 네비게이션**: 고정 위치, Safe Area 패딩
- **BottomSheet**: 드래그 인터랙션
- **터치 이벤트**: 모든 버튼에 활성 상태 피드백
- **메타 태그**: viewport-fit=cover (notch 대응)

## 🐛 트러블슈팅

### 지도가 로드되지 않을 경우
1. `index.html`의 Kakao Maps SDK 키 확인
2. 키가 유효한지 Kakao Developer 콘솔에서 확인
3. 브라우저 콘솔 확인 (CORS 에러 등)

### 시설 데이터가 보이지 않을 경우
1. 백엔드 `/api/facilities/all` 엔드포인트 테스트
2. 공공데이터포털 API 키 확인
3. 데이터베이스 연결 상태 확인

### 위치 권한 오류
- 앱이 HTTPS 또는 localhost에서 실행 중인지 확인
- 브라우저 위치 권한 설정 확인

## 📚 API 문서

자세한 API 문서는 각 라우터 파일의 주석을 참고하세요.

## 🤝 기여

풀 리퀘스트는 언제든 환영합니다!

## 📄 라이센스

MIT License

---

**개발팀**: Happiness Factory Season 1  
**마지막 업데이트**: 2025년 12월 4일
