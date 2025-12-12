from fastapi import APIRouter, HTTPException
from backend.models.start_interview_request import StartInterviewRequest
from backend.models.next_question_request import NextQuestionRequest
from backend.services.interview_service import InterviewService
from typing import Dict

router = APIRouter()
interview_service = InterviewService()


@router.post("/start")
def start_interview(request: StartInterviewRequest) -> Dict:
    try:
        result = interview_service.start_session(request.topic)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/next")
def next_question(request: NextQuestionRequest) -> Dict:
    try:
        result = interview_service.generate_follow_up_question(
            request.session_id,
            request.user_answer
        )
        return result
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/feedback/{session_id}")
def session_feedback(session_id: int) -> Dict:
    try:
        feedback = interview_service.generate_feedback(session_id)
        return {"feedback": feedback}
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

