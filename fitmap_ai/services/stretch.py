from ..database.connection import get_connection

def fetch_stretching():
    query = """
        SELECT muscle_group, type_name, description
        FROM exercise_type
        WHERE workout_type = 'FLEXIBILITY'
    """

    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(query)
    rows = cursor.fetchall()
    conn.close()

    data = {}

    for r in rows:
        g = r["muscle_group"]
        data.setdefault(g, []).append({
            "name": r["type_name"],
            "description": r["description"] or "",
        })

    return data


def fetch_stretch_detail(name: str):
    query = """
        SELECT muscle_group, type_name, description
        FROM exercise_type
        WHERE type_name = %s AND workout_type='FLEXIBILITY'
        LIMIT 1
    """

    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(query, (name,))
    row = cursor.fetchone()
    conn.close()

    if not row:
        return {"error": "스트레칭 정보를 찾을 수 없습니다."}

    return {
        "name": row["type_name"],
        "muscle_group": row["muscle_group"],
        "description": row["description"] or "설명이 등록되지 않았어요."
    }
