from fastapi import APIRouter
from ..services.exercises import (
    fetch_exercises_by_body,
    fetch_exercises_by_category,
    fetch_exercise_detail,
)

router = APIRouter(prefix="/exercise", tags=["exercise"])


# -----------------------------
# 1) 부위 리스트
# -----------------------------
@router.get("/body-parts")
def get_body_parts():
    data = fetch_exercises_by_body()
    return {"parts": list(data.keys())}


# -----------------------------
# 2) 특정 부위 운동 (GET)
# Node: GET /exercise/by-body?part=하체
# -----------------------------
@router.get("/by-body")
def by_body(part: str):
    data = fetch_exercises_by_body()
    return {"items": data.get(part, [])}


# -----------------------------
# 3) 카테고리 리스트(GET)
# -----------------------------
@router.get("/categories")
def get_categories():
    data = fetch_exercises_by_category()
    return {"categories": list(data.keys())}


# -----------------------------
# 4) 특정 카테고리 운동(GET)
# Node: GET /exercise/by-category?category=유산소
# -----------------------------
@router.get("/by-category")
def by_category(category: str):
    data = fetch_exercises_by_category()
    return {"items": data.get(category, [])}


# -----------------------------
# 5) 운동 상세(GET)
# Node: GET /exercise/detail?name=스쿼트
# -----------------------------
@router.get("/detail")
def detail(name: str, weight: float = 70.0):
    return fetch_exercise_detail(name, weight)
