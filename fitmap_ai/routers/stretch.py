from fastapi import APIRouter
from pydantic import BaseModel
from ..services.stretch import fetch_stretching, fetch_stretch_detail

router = APIRouter(prefix="/stretch", tags=["stretch"])

class Part(BaseModel):
    part: str

class Name(BaseModel):
    name: str


@router.get("/body-parts")
def body_parts():
    data = fetch_stretching()
    return {"parts": list(data.keys())}


@router.post("/by-body")
def body_list(payload: Part):
    data = fetch_stretching()
    return {"items": data.get(payload.part, [])}


@router.post("/detail")
def detail(payload: Name):
    return fetch_stretch_detail(payload.name)
