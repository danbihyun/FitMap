from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers.exercise import router as exercise_router
from routers.stretch import router as stretch_router
from routers.music import router as music_router


app = FastAPI(title="FitMap AI Server")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(exercise_router)
app.include_router(stretch_router)
app.include_router(music_router)

@app.get("/")
def root():
    return {"message": "FitMap AI Server running"}
