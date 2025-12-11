from fastapi import APIRouter, HTTPException
from backend.services.interview_service import InterviewService

router = APIRouter()
interview_service = InterviewService()

@router.get("/{session_id}")
def get_session(session_id: int):
    try:
        session = interview_service.get_session(session_id)
        return session
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/")
def get_all_sessions():
    try:
        sessions = interview_service.get_all_completed_sessions()
        return {"sessions": sessions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
