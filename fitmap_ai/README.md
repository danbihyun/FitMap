# FitMap AI Server

챗봇의 AI 기능을 제공하는 Python FastAPI 서버입니다.

## 📋 개요

이 서버는 챗봇 기능의 핵심 AI 엔진으로, 다음과 같은 기능을 제공합니다:

- **운동 데이터 조회**: MySQL 데이터베이스에서 운동 정보를 조회하여 챗봇에 제공
- **스트레칭 정보**: 유연성 운동 데이터 조회
- **음악 추천**: Deezer API를 통한 운동별 맞춤 음악 추천

## 🏗 아키텍처

```
프론트엔드 (Vue.js)
    ↓ HTTP 요청
백엔드 (Node.js/Express) - /api/exercise, /api/stretch, /api/music
    ↓ HTTP 요청 (axios)
Python 서버 (FastAPI) - /exercise, /stretch, /music
    ↓ SQL 쿼리
MySQL 데이터베이스
```

## 📁 폴더 구조

```
fitmap_ai/
├── main.py              # FastAPI 앱 진입점
├── database/
│   └── connection.py    # MySQL 데이터베이스 연결 설정
├── routers/             # API 라우터
│   ├── exercise.py      # 운동 관련 API
│   ├── stretch.py       # 스트레칭 관련 API
│   └── music.py         # 음악 추천 API
├── services/            # 비즈니스 로직
│   ├── exercises.py     # 운동 데이터 조회 로직
│   ├── stretch.py       # 스트레칭 데이터 조회 로직
│   └── deezer.py        # Deezer API 음악 추천 로직
├── requirements.txt     # Python 의존성
└── .env                 # 환경 변수 (생성 필요)
```

## 🚀 설치 및 실행

### 1. Python 의존성 설치

```bash
cd fitmap_ai
pip install -r requirements.txt
```

필요한 패키지:
- `fastapi`: 웹 프레임워크
- `uvicorn`: ASGI 서버
- `pymysql`: MySQL 데이터베이스 연결
- `requests`: HTTP 요청 (Deezer API)
- `python-dotenv`: 환경 변수 관리

### 2. 환경 변수 설정

`fitmap_ai/.env` 파일을 생성하고 다음 내용을 입력하세요:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=fitness_app
```

> ⚠️ **중요**: 백엔드와 같은 데이터베이스를 사용하지만, Python 서버는 별도의 `.env` 파일이 필요합니다.

### 3. 서버 실행

```bash
# 개발 모드 (자동 재시작)
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload

# 프로덕션 모드
python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

또는 루트에서 실행:

```bash
cd total
npm run start:python
```

## 📡 API 엔드포인트

### 운동 API (`/exercise`)

- `GET /exercise/body-parts` - 부위 리스트 조회
- `GET /exercise/by-body?part={부위}` - 특정 부위 운동 조회
- `GET /exercise/categories` - 카테고리 리스트 조회
- `GET /exercise/by-category?category={카테고리}` - 특정 카테고리 운동 조회
- `GET /exercise/detail?name={운동명}&weight={체중}` - 운동 상세 정보

### 스트레칭 API (`/stretch`)

- `GET /stretch/body-parts` - 스트레칭 부위 리스트
- `POST /stretch/by-body` - 부위별 스트레칭 조회
  ```json
  {
    "part": "목"
  }
  ```
- `POST /stretch/detail` - 스트레칭 상세 정보
  ```json
  {
    "name": "목 스트레칭"
  }
  ```

### 음악 추천 API (`/music`)

- `GET /music/types` - 운동 종류 리스트
- `GET /music/moods` - 분위기 리스트
- `POST /music/recommend` - 음악 추천
  ```json
  {
    "category": "cardio",
    "mood": "upbeat"
  }
  ```

## 🔗 데이터베이스 연결

### 데이터베이스 스키마

이 서버는 `exercise_type` 테이블을 사용합니다:

```sql
exercise_type (
  type_id INT PRIMARY KEY,
  type_name VARCHAR(50) UNIQUE,
  description VARCHAR(200),
  muscle_group VARCHAR(50),
  met_value DECIMAL(4,1),
  difficulty ENUM(...),
  workout_type ENUM(...)
)
```

### 연결 확인

데이터베이스 연결이 제대로 되었는지 확인하려면:

```python
from fitmap_ai.database.connection import get_connection

conn = get_connection()
cursor = conn.cursor()
cursor.execute("SELECT 1")
result = cursor.fetchone()
print("DB 연결 성공!" if result else "DB 연결 실패")
conn.close()
```

## 🐛 문제 해결

### 데이터베이스 연결 오류

1. **`.env` 파일 확인**
   - `fitmap_ai/.env` 파일이 존재하는지 확인
   - 환경 변수가 올바르게 설정되었는지 확인

2. **MySQL 서버 확인**
   ```bash
   # MySQL 서버가 실행 중인지 확인
   mysql -u root -p
   ```

3. **데이터베이스 존재 확인**
   ```sql
   SHOW DATABASES;
   USE fitness_app;
   SHOW TABLES;
   ```

4. **연결 정보 확인**
   - `DB_HOST`: MySQL 서버 주소 (기본값: localhost)
   - `DB_USER`: MySQL 사용자명 (기본값: root)
   - `DB_PASSWORD`: MySQL 비밀번호
   - `DB_NAME`: 데이터베이스 이름 (기본값: fitness_app)

### 포트 충돌

포트 8000이 이미 사용 중인 경우:

```bash
# 다른 포트로 실행
python -m uvicorn main:app --host 0.0.0.0 --port 8001 --reload
```

그리고 `backend/src/services/pythonClient.js`에서 `PYTHON_BASE_URL`을 수정하세요.

### 의존성 설치 오류

```bash
# Python 버전 확인 (3.8 이상 필요)
python --version

# pip 업그레이드
pip install --upgrade pip

# 가상환경 사용 권장
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

## 🔄 백엔드와의 통합

백엔드 서버(`backend`)는 이 Python 서버를 프록시로 사용합니다:

1. 프론트엔드에서 `/api/exercise/...` 요청
2. 백엔드가 `/api/exercise/...` 라우트에서 Python 서버 호출
3. Python 서버가 데이터베이스에서 데이터 조회
4. 결과를 백엔드를 통해 프론트엔드로 반환

이 구조의 장점:
- Node.js와 Python의 장점을 모두 활용
- 각 서버의 역할 분리
- 독립적인 확장 가능

## 📝 참고사항

- 이 서버는 **백엔드 서버와 같은 데이터베이스**를 사용합니다
- 백엔드는 Prisma ORM을 사용하고, Python 서버는 PyMySQL을 직접 사용합니다
- 두 서버가 같은 데이터베이스를 공유하므로 데이터 일관성이 유지됩니다


