from pydantic import BaseModel


class NextQuestionRequest(BaseModel):
    session_id: int
    user_answer: str