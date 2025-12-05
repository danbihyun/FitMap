import pymysql
import random
from typing import Dict, List, Tuple
import os

# ======================================
# DB 연결
# ======================================
def get_connection():
    # Railway DB 연결 (환경변수 또는 직접 설정)
    return pymysql.connect(
        host="crossover.proxy.rlwy.net",
        port=15520,
        user="root",
        password="DmRXSvhogImXYfRlAGzglNaNzZJlNyfc",
        database="railway",
        cursorclass=pymysql.cursors.DictCursor,
    )

# ======================================
# ENUM 매핑
# ======================================
WORKOUT_MAP = {
    "CARDIO": 1,
    "STRENGTH": 2,
    "FLEXIBILITY": 3,
    "DAILY_ACTIVITY": 0,
}

DIFFICULTY_MAP = {
    "BEGINNER": 1,
    "INTERMEDIATE": 2,
    "ADVANCED": 3,
}

# ======================================
# Exercise 클래스
# ======================================
class Exercise:
    def __init__(self, ex_id: int, name: str, workout_type_id: int, difficulty: int):
        self.id = ex_id
        self.name = name
        self.workout_type_id = workout_type_id
        self.difficulty = difficulty

# ======================================
# recommend_history 체크 및 저장
# ======================================
def has_saved_today(user_id: int) -> bool:
    conn = get_connection()
    with conn.cursor() as cur:
        cur.execute("""
            SELECT COUNT(*) AS cnt
            FROM recommend_history
            WHERE user_id = %s
              AND DATE(created_at) = CURDATE()
        """, (user_id,))
        row = cur.fetchone()
    conn.close()
    return row["cnt"] > 0


def save_recommend_log(user_id: int, type_id: int, score: float):
    conn = get_connection()
    with conn.cursor() as cur:
        cur.execute("""
            INSERT INTO recommend_history (user_id, type_id, score)
            VALUES (%s, %s, %s)
        """, (user_id, type_id, score))
    conn.commit()
    conn.close()

# ======================================
# exercise_type 가져오기
# ======================================
def fetch_all_exercises() -> List[Exercise]:
    conn = get_connection()
    with conn.cursor() as cur:
        cur.execute("""
            SELECT type_id AS id, type_name, workout_type, difficulty
            FROM exercise_type
        """)
        rows = cur.fetchall()
    conn.close()

    exercises = []
    for r in rows:
        wt = WORKOUT_MAP.get(r["workout_type"], 0)
        diff = DIFFICULTY_MAP.get(r["difficulty"], 1)
        exercises.append(Exercise(r["id"], r["type_name"], wt, diff))

    return exercises

# ======================================
# user_preference 가져오기
# ======================================
def fetch_user_preference(user_id: int) -> Dict[int, int]:
    conn = get_connection()
    with conn.cursor() as cur:
        cur.execute("""
            SELECT type_id, preference_level
            FROM user_preference
            WHERE user_id = %s
        """, (user_id,))
        rows = cur.fetchall()
    conn.close()
    return {r["type_id"]: r["preference_level"] for r in rows}

# ======================================
# workout_log 기반 데이터
# ======================================
def fetch_recent_workout_count(user_id: int, days: int = 14) -> int:
    conn = get_connection()
    with conn.cursor() as cur:
        cur.execute(f"""
            SELECT COUNT(*) AS cnt
            FROM workout_log
            WHERE user_id = %s
              AND log_date >= DATE_SUB(CURDATE(), INTERVAL {days} DAY)
        """, (user_id,))
        row = cur.fetchone()
    conn.close()
    return row["cnt"]

def fetch_recent_exercise_types(user_id: int, days: int = 3) -> List[int]:
    conn = get_connection()
    with conn.cursor() as cur:
        cur.execute(f"""
            SELECT DISTINCT exercise_type_id
            FROM workout_log
            WHERE user_id = %s
              AND log_date >= DATE_SUB(CURDATE(), INTERVAL {days} DAY)
        """, (user_id,))
        rows = cur.fetchall()
    conn.close()
    return [r["exercise_type_id"] for r in rows]

def fetch_recent_workout_ratios(user_id: int, days: int = 14) -> Dict[int, float]:
    conn = get_connection()
    with conn.cursor() as cur:
        cur.execute(f"""
            SELECT et.workout_type, COUNT(*) AS cnt
            FROM workout_log wl
            JOIN exercise_type et
              ON wl.exercise_type_id = et.type_id
            WHERE wl.user_id = %s
              AND wl.log_date >= DATE_SUB(CURDATE(), INTERVAL {days} DAY)
            GROUP BY et.workout_type
        """, (user_id,))
        rows = cur.fetchall()
    conn.close()

    total = sum(r["cnt"] for r in rows)
    if total == 0:
        return {}

    ratios = {}
    for r in rows:
        wt = WORKOUT_MAP.get(r["workout_type"], 0)
        ratios[wt] = r["cnt"] / total
    return ratios

def fetch_type_frequency(user_id: int, days: int = 7) -> Dict[int, int]:
    conn = get_connection()
    with conn.cursor() as cur:
        cur.execute(f"""
            SELECT exercise_type_id, COUNT(*) AS cnt
            FROM workout_log
            WHERE user_id = %s
              AND log_date >= DATE_SUB(CURDATE(), INTERVAL {days} DAY)
            GROUP BY exercise_type_id
        """, (user_id,))
        rows = cur.fetchall()
    conn.close()
    return {r["exercise_type_id"]: r["cnt"] for r in rows}

# ======================================
# 체력 레벨 계산
# ======================================
def fetch_user_fitness_level(user_id: int) -> int:
    cnt = fetch_recent_workout_count(user_id)
    if cnt <= 1: return 2
    if cnt <= 4: return 3
    if cnt <= 7: return 4
    return 5

# ======================================
# 점수 계산 함수
# ======================================
PREFERENCE_BASE = 1.4

def preference_score(ex, pref):
    lv = pref.get(ex.id, 0)
    return PREFERENCE_BASE ** lv if lv > 0 else 0

def intensity_score(ex, level):
    diff = abs(ex.difficulty - level)
    if diff == 0: return 3
    if diff == 1: return 1
    return -2

def balance_score(ex, ratios):
    r = ratios.get(ex.workout_type_id, 0)
    if r < 0.20: return 3
    if r < 0.30: return 1
    if r > 0.60: return -2
    return 0

def diversity_score(ex_id, freq):
    c = freq.get(ex_id, 0)
    if c == 0: return 3
    if c == 1: return 1
    if c >= 3: return -3
    return 0

def recent_penalty_score(ex_id, recent_list):
    return -12 if ex_id in recent_list else 0

def difficulty_auto_boost(ex, recent_cnt):
    if recent_cnt >= 5:
        if ex.difficulty == 3: return 4
        if ex.difficulty == 2: return 2
        return -2
    if recent_cnt <= 1:
        if ex.difficulty == 1: return 4
        if ex.difficulty == 2: return 2
        return -4
    return 0

# ======================================
# 공통 추천 처리
# ======================================
def finalize_recommendation(user_id: int, tmp, top_n: int, mode: str):
    tmp.sort(key=lambda x: x[1], reverse=True)
    selected = tmp[:top_n]

    # ⭐ 하이브리드 모드일 때만 저장 + 하루 1번 제한
    if mode == "hybrid":
        if not has_saved_today(user_id):
            for ex, sc in selected:
                sc = round(sc, 2)
                save_recommend_log(user_id, ex.id, sc)

    # 출력도 소수 2자리
    return [(ex.name, round(sc, 2)) for ex, sc in selected]

# ======================================
# 추천 모드들
# ======================================
def recommend_by_preference(user_id, top_n):
    ex_list = fetch_all_exercises()
    pref = fetch_user_preference(user_id)
    tmp = [(ex, preference_score(ex, pref)) for ex in ex_list]
    return format_result(finalize_recommendation(user_id, tmp, top_n, "preference"))

def recommend_by_intensity(user_id, top_n):
    ex_list = fetch_all_exercises()
    level = fetch_user_fitness_level(user_id)
    tmp = [(ex, intensity_score(ex, level)) for ex in ex_list]
    return format_result(finalize_recommendation(user_id, tmp, top_n, "intensity"))

def recommend_by_balance(user_id, top_n):
    ex_list = fetch_all_exercises()
    ratios = fetch_recent_workout_ratios(user_id)
    tmp = [(ex, balance_score(ex, ratios)) for ex in ex_list]
    return format_result(finalize_recommendation(user_id, tmp, top_n, "balance"))

def recommend_hybrid(user_id, top_n):
    ex_list = fetch_all_exercises()
    pref = fetch_user_preference(user_id)
    level = fetch_user_fitness_level(user_id)
    ratios = fetch_recent_workout_ratios(user_id)
    recent_list = fetch_recent_exercise_types(user_id)
    freq = fetch_type_frequency(user_id)
    recent_cnt = fetch_recent_workout_count(user_id)

    tmp = []
    for ex in ex_list:
        total = (
            preference_score(ex, pref) * 2.4 +
            intensity_score(ex, level) * 1.8 +
            difficulty_auto_boost(ex, recent_cnt) * 1.5 +
            balance_score(ex, ratios) * 2.0 +
            diversity_score(ex.id, freq) * 1.7 +
            recent_penalty_score(ex.id, recent_list) * 2.5
        )

        # ⭐ 동점 방지 & 다양성 확보
        total += random.uniform(0, 0.05)

        tmp.append((ex, total))

    return format_result(finalize_recommendation(user_id, tmp, top_n, "hybrid"))

def recommend_random_filtered(user_id, top_n):
    ex_list = fetch_all_exercises()
    level = fetch_user_fitness_level(user_id)
    filtered = [ex for ex in ex_list if ex.difficulty <= level + 1]
    selected = random.sample(filtered, min(top_n, len(filtered)))

    tmp = [(ex, 0) for ex in selected]
    return format_result(finalize_recommendation(user_id, tmp, top_n, "random"))

# ======================================
# 메인
# ======================================
def recommend(user_id: int, mode: str, top_n: int = 4):
    mode = mode.lower()
    if mode == "preference":
        return recommend_by_preference(user_id, top_n)
    elif mode == "intensity":
        return recommend_by_intensity(user_id, top_n)
    elif mode == "balance":
        return recommend_by_balance(user_id, top_n)
    elif mode == "hybrid":
        return recommend_hybrid(user_id, top_n)
    elif mode == "random":
        return recommend_random_filtered(user_id, top_n)
    else:
        raise ValueError("Unknown mode")

# ======================================
# format
# ======================================
def format_result(scores):
    return [name for name, _ in scores]

# ======================================
# 테스트 실행
# ======================================
if __name__ == "__main__":
    import sys
    
    # 커맨드 라인 인자로 user_id 받기
    if len(sys.argv) > 1:
        uid = int(sys.argv[1])
    else:
        uid = 1  # 기본값

    print("\n=== [선호도] ===")
    print(recommend(uid, "preference"))

    print("\n=== [난이도] ===")
    print(recommend(uid, "intensity"))

    print("\n=== [밸런스] ===")
    print(recommend(uid, "balance"))

    print("\n=== [하이브리드] ===")
    print(recommend(uid, "hybrid"))

    print("\n=== [랜덤] ===")
    print(recommend(uid, "random"))
