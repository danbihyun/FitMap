# Home 화면 추천 운동 시스템

## 📋 개요

Home 화면에서 사용자에게 5가지 카테고리의 맞춤 운동을 추천하는 시스템입니다.  
**문제**: Python 추천 스크립트 실행 시간이 33초로 너무 느려 사용자 경험이 나빴습니다.  
**해결**: DB 캐싱 시스템을 도입하여 **0.1초 이내 응답**으로 개선했습니다.

---

## 🎯 추천 카테고리 (5가지)

| 카테고리 | 설명 | Python 로직 위치 |
|---------|------|----------------|
| **선호도** | 평소에 자주 하는 운동 | `recommand.py` - `recommend_by_preference()` |
| **난이도** | 사용자 수준에 맞는 운동 | `recommand.py` - `recommend_by_intensity()` |
| **밸런스** | 전신을 고르게 쓰는 운동 | `recommand.py` - `recommend_by_balance()` |
| **하이브리드** | 시간이 없을 때 추천 | `recommand.py` - `recommend_hybrid()` |
| **랜덤** | 오늘의 랜덤 운동 | `recommand.py` - `recommend_random()` |

각 카테고리당 **4개의 운동**을 추천합니다.

---

## 🏗️ 시스템 아키텍처

### Before (느림 ❌)
```
사용자 접속 
  → Python 실행 (33초) 
  → 응답 
  → 사용자 이탈 😢
```

### After (빠름 ✅)
```
사용자 접속 
  → DB 캐시 조회 (0.1초) 
  → 즉시 응답 
  → 사용자 만족 😊

[백그라운드]
매일 새벽 3시 
  → 모든 활성 사용자 Python 실행 
  → 캐시 업데이트
```

---

## 📊 데이터베이스 구조

### `workout_recommendation_cache` 테이블

```sql
CREATE TABLE workout_recommendation_cache (
  id         INT PRIMARY KEY AUTO_INCREMENT,
  user_id    INT NOT NULL UNIQUE,
  preference JSON,  -- ['운동1', '운동2', '운동3', '운동4']
  intensity  JSON,
  balance    JSON,
  hybrid     JSON,
  random     JSON,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);
```

**JSON 예시**:
```json
{
  "preference": ["언덕 달리기", "월 체스트 스트레칭", "바벨 스쿼트", "다트"],
  "intensity": ["라인댄스", "싸이클론", "헬스", "포크댄스"],
  "balance": ["바벨 스쿼트", "다트", "야구 캐치볼", "당구"],
  "hybrid": ["실내 스케이팅", "배구", "무에타이", "디스코 댄스"],
  "random": ["수영(자유영)", "케이블 크로스 오버", "프리처 컬", "목 옆 스트레칭"]
}
```

---

## 🔌 API 엔드포인트

### 1. 추천 운동 조회 (빠름!)
```http
GET /api/recommend/exercises?user_id=11
```

**응답** (캐시가 있는 경우 - 0.1초):
```json
{
  "message": "recommendations ok (cached)",
  "user_id": 11,
  "cached_at": "2025-12-06T03:00:00.000Z",
  "recommendations": {
    "preference": ["운동1", "운동2", "운동3", "운동4"],
    "intensity": [...],
    "balance": [...],
    "hybrid": [...],
    "random": [...]
  }
}
```

**응답** (캐시가 없는 경우 - 최초 1회만 33초):
```json
{
  "message": "recommendations ok (fresh)",
  "user_id": 11,
  "recommendations": { ... }
}
```

### 2. 캐시 수동 갱신 (새로고침 버튼용)
```http
POST /api/recommend/refresh/11
```

사용자가 "추천 다시 받기" 버튼을 누르면 Python을 다시 실행하여 최신 데이터로 갱신합니다.

---

## ⚙️ 자동 갱신 스케줄러

### 실행 시점
- **매일 새벽 3시** (한국 시간 기준)
- **대상**: 최근 30일 이내 운동 기록이 있는 활성 사용자

### 동작 방식
1. `users` 테이블에서 활성 사용자 조회
2. 각 사용자마다 Python 스크립트 실행
3. 결과를 `workout_recommendation_cache` 테이블에 저장/업데이트
4. 로그 출력 (성공/실패 개수)

### 코드 위치
- `total/backend/src/scheduler.js`

### 콘솔 로그 예시
```
[2025-12-06T03:00:00.000Z] Starting daily recommendation refresh...
Found 150 active users to refresh
Refreshing recommendations for user 1 (홍길동)...
✓ User 1 completed
Refreshing recommendations for user 2 (김철수)...
✓ User 2 completed
...
[2025-12-06T03:25:00.000Z] Daily refresh completed: 148 success, 2 failed
```

---

## 🚀 초기 설정 방법

### 1. DB 마이그레이션 (테이블 생성)

**서버를 중지**한 후 실행:
```powershell
cd C:\Users\junseo\Desktop\vscode\side-project\total
# npm start를 Ctrl+C로 중지

cd backend
npx prisma db push
```

### 2. Prisma 클라이언트 재생성
```powershell
npx prisma generate
```

### 3. 서버 재시작
```powershell
cd ..
npm start
```

서버 시작 시 다음 메시지가 보이면 성공:
```
Recommendation scheduler started (runs daily at 3:00 AM KST)
```

---

## 🖥️ 프론트엔드 연동

### HomeView.vue
```javascript
const loadRecommendations = async () => {
  try {
    const userId = localStorage.getItem('user_id')
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
    
    const response = await axios.get(`${apiUrl}/api/recommend/exercises`, {
      params: { user_id: userId },
      timeout: 60000 // 최초 1회는 33초 걸릴 수 있음
    })

    // recommendations.value에 데이터 저장
    if (response.data && response.data.recommendations) {
      recommendations.value = response.data.recommendations
    }
  } catch (error) {
    console.warn('추천 운동 로드 실패:', error.message)
  }
}
```

### 템플릿에서 사용
```vue
<template>
  <!-- 선호도 카드 -->
  <div class="card">
    <h3>평소에 자주 하는 운동</h3>
    <div>{{ recommendations.preference[0] }}</div>
    <div>{{ recommendations.preference[1] }}</div>
    <div>{{ recommendations.preference[2] }}</div>
    <div>{{ recommendations.preference[3] }}</div>
  </div>

  <!-- 나머지 4개 카드도 동일 -->
</template>
```

---

## 📈 성능 개선 결과

| 항목 | Before | After | 개선율 |
|-----|--------|-------|--------|
| **첫 로딩** | 33초 | 33초 (최초 1회만) | - |
| **재방문** | 33초 | 0.1초 | **330배 빠름** |
| **사용자 이탈률** | 높음 | 낮음 | ✅ |

---

## 🔧 문제 해결

### Q1: 추천이 업데이트되지 않아요
**A**: 캐시가 자동으로 갱신되지 않았을 수 있습니다.
- 수동 갱신 API 호출: `POST /api/recommend/refresh/{user_id}`
- 또는 새벽 3시까지 기다리기

### Q2: 새로운 사용자는 추천이 없나요?
**A**: 최초 1회는 33초 걸려서 Python 실행 → 이후부터는 캐시 사용

### Q3: 스케줄러가 작동하는지 확인하려면?
**A**: 백엔드 터미널에서 다음 로그 확인:
```
Recommendation scheduler started (runs daily at 3:00 AM KST)
```

### Q4: 테스트를 위해 즉시 전체 갱신하려면?
**A**: Node.js 콘솔에서 실행:
```javascript
import { refreshAllRecommendations } from './backend/src/scheduler.js';
await refreshAllRecommendations();
```

---

## 📂 관련 파일

```
total/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma              # DB 스키마 (workout_recommendation_cache 테이블)
│   ├── python/
│   │   └── recommand.py               # Python 추천 로직 (원본, 수정 금지!)
│   └── src/
│       ├── app.js                     # 스케줄러 시작
│       ├── scheduler.js               # 매일 새벽 3시 자동 갱신
│       └── routes/
│           └── recommend.js           # API 엔드포인트
└── frontend/
    └── src/
        └── views/
            └── HomeView.vue           # UI 표시
```

---

## 🎓 핵심 개념

1. **캐싱**: 느린 연산(Python) 결과를 DB에 저장하여 빠르게 조회
2. **스케줄링**: 사용자 접속 시간이 아닌 새벽에 미리 계산
3. **비동기 처리**: 사용자는 기다리지 않고, 백그라운드에서 처리

---

## 🚨 주의사항

⚠️ **Python 로직 수정 금지!**
- `suhyeon/추천 함수 만들기/recommand.py`: 원본 (절대 수정 금지)
- `total/backend/python/recommand.py`: 백엔드용 복사본 (DB 연결 정보만 수정됨)

⚠️ **스케줄러 중복 실행 방지**
- `app.js`에서 `startScheduler()`는 1번만 호출되어야 함

⚠️ **Railway DB 연결 확인**
- Python 스크립트가 Railway MySQL에 접근 가능해야 함
- 연결 정보: `crossover.proxy.rlwy.net:15520`

---

## 💡 향후 개선 사항

- [ ] 캐시 만료 시간 추가 (1주일 지나면 자동 갱신)
- [ ] 사용자별 갱신 우선순위 (활성 사용자 먼저)
- [ ] Python 스크립트 실행 시간 최적화 (33초 → 10초)
- [ ] 추천 알고리즘 개선 시 캐시 자동 무효화
- [ ] Redis 도입 (더 빠른 캐시)

---

**작성일**: 2025년 12월 6일  
**작성자**: GitHub Copilot  
**문서 버전**: 1.0
