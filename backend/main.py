from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.routers import interview_router, session_router

app = FastAPI(
    title="Anthropic AI Interviewer mini-clone",
    description="Anthropic AI Interviewer mini-clone",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health check
@app.get("/health")
def health():
    return {"status": "ok"}

# Include routers
app.include_router(interview_router.router, prefix="/interview", tags=["Interview"])
app.include_router(session_router.router, prefix="/session", tags=["Session"])
