from pydantic import BaseModel


class StartInterviewRequest(BaseModel):
    topic: str
