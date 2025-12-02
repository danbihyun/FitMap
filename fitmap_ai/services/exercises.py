from typing import Dict, List
from ..database.connection import get_connection

def fetch_exercises_by_body() -> Dict[str, List[dict]]:
    query = """
        SELECT muscle_group, type_name, description, difficulty, met_value
        FROM exercise_type
        WHERE muscle_group IS NOT NULL AND muscle_group != ''
        ORDER BY muscle_group, type_name
    """

    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(query)
    rows = cursor.fetchall()
    conn.close()

    data: Dict[str, List[dict]] = {}

    for r in rows:
        group = r["muscle_group"]
        data.setdefault(group, []).append({
            "name": r["type_name"],
            "description": r["description"] or "",
            "difficulty": r["difficulty"],
            "met_value": r["met_value"],
        })

    return data


def fetch_exercises_by_category() -> Dict[str, List[dict]]:
    query = """
        SELECT workout_type, type_name, description, difficulty, met_value
        FROM exercise_type
        ORDER BY workout_type, type_name
    """

    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(query)
    rows = cursor.fetchall()
    conn.close()

    cat_map = {
        "CARDIO": "CARDIO (유산소)",
        "STRENGTH": "STRENGTH (근력)",
        "FLEXIBILITY": "FLEXIBILITY (유연성)",
        "BALANCE": "BALANCE (균형)",
        "SPORTS": "SPORTS (스포츠)",
        "DAILY_ACTIVITY": "DAILY_ACTIVITY (일상)",
    }

    data: Dict[str, List[dict]] = {}

    for r in rows:
        cat = cat_map.get(r["workout_type"], r["workout_type"])
        data.setdefault(cat, []).append({
            "name": r["type_name"],
            "description": r["description"] or "",
            "difficulty": r["difficulty"],
            "met_value": r["met_value"],
        })

    return data


def fetch_exercise_detail(name: str, weight: float = 70.0) -> dict:
    query = """
        SELECT type_name, muscle_group, difficulty, met_value, description
        FROM exercise_type
        WHERE type_name = %s LIMIT 1
    """

    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(query, (name,))
    row = cursor.fetchone()
    conn.close()

    if not row:
        return {"error": "운동을 찾을 수 없습니다."}

    met = row["met_value"]
    if met:
        kcal = round(0.0175 * float(met) * float(weight), 2)
        kcal_text = f"{kcal} kcal (회원 체중 기준)"
    else:
        kcal_text = "정보 없음"

    return {
        "name": row["type_name"],
        "muscle_group": row["muscle_group"],
        "difficulty": row["difficulty"],
        "met_value": row["met_value"],
        "kcal_per_min": kcal_text,
        "description": row["description"] or "설명이 등록되지 않았어요."
    }
