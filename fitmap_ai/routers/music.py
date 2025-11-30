from fastapi import APIRouter
from pydantic import BaseModel
from ..services.deezer import fetch_deezer_recommendations, fallback_music

router = APIRouter(prefix="/music", tags=["music"])

class MusicReq(BaseModel):
    category: str
    mood: str


@router.get("/types")
def types():
    return {
        "types": [
            {"label": "유산소", "key": "cardio"},
            {"label": "근력운동", "key": "strength"},
            {"label": "스트레칭", "key": "stretch"},
            {"label": "균형 운동", "key": "balance"},
            {"label": "스포츠", "key": "sports"},
            {"label": "일상 활동", "key": "daily"},
        ]
    }


@router.get("/moods")
def moods():
    return {
        "moods": [
            {"label": "업비트", "key": "upbeat"},
            {"label": "집중", "key": "focused"},
            {"label": "차분", "key": "chill"},
        ]
    }



@router.post("/recommend")
def recommend(payload: MusicReq):
    result = fetch_deezer_recommendations(payload.category, payload.mood)
    if not result:
        return {
            "source": "fallback",
            "tracks": fallback_music(),
            "message": "Deezer 검색 실패. 샘플 제공합니다."
        }
    return {
        "source": "deezer",
        "tracks": result
    }
