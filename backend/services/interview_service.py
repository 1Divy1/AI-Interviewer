from backend.services.llm_service import LLMService
from backend.utils import get_next_session_id
from backend.storage.session_storage import SessionStorage
from backend.config import SESSIONS_FILE_PATH
from typing import Dict


class InterviewService:
    def __init__(self):
        self.llm_service: LLMService = LLMService()
        self.sessions: Dict[int, Dict] = {}  # Active sessions only
        self.storage = SessionStorage(SESSIONS_FILE_PATH)

    def start_session(self, topic: str) -> Dict[str, any]:
        # generate new session ID
        session_id = get_next_session_id()

        # generate first question
        first_question = self.generate_first_question(topic)

        # store the new session in the sessions list
        self.sessions[session_id] = {
            "topic": topic,
            "conversation_history": [],
            "current_question_index": 1,
            "questions": [first_question],
            "answers": []
        }

        return {
            "session_id": session_id,
            "question": first_question
        }

    def generate_first_question(self, topic: str) -> str:
        prompt = self.llm_service.get_first_question_prompt(topic)
        return self.llm_service.inference(prompt)

    def generate_follow_up_question(self, session_id: int, user_answer: str) -> Dict:
        if session_id not in self.sessions:
            raise ValueError(f"Session {session_id} not found")

        session = self.sessions[session_id]
        session["answers"].append(user_answer)

        conversation_history = self._build_conversation_history(session)
        next_index = session["current_question_index"] + 1

        if next_index > 4:
            # Interview complete - return completion status
            return {"completed": True, "question": None}

        prompt = self.llm_service.get_follow_up_prompt(
            topic=session["topic"],
            conversation_history=conversation_history,
            next_index=next_index
        )

        next_question = self.llm_service.inference(prompt)
        session["questions"].append(next_question)
        session["current_question_index"] = next_index

        return {"completed": False, "question": next_question}

    def generate_feedback(self, session_id: int) -> str:
        # Check if feedback was already generated (session in storage)
        try:
            completed_session = self.storage.get_session(session_id)
            if "feedback" in completed_session:
                return completed_session["feedback"]
        except ValueError:
            pass  # Session not in storage, continue with active session

        if session_id not in self.sessions:
            raise ValueError(f"Session {session_id} not found")

        session = self.sessions[session_id]

        if len(session["answers"]) < 4:
            raise ValueError("Interview not completed yet")

        transcript = self._build_full_transcript(session)
        prompt = self.llm_service.get_feedback_prompt(transcript)
        feedback = self.llm_service.inference(prompt)

        # Save completed session to storage and remove from memory
        session["feedback"] = feedback
        self.storage.save_session(session_id, session)
        del self.sessions[session_id]

        return feedback

    def get_session(self, session_id: int) -> Dict:
        # Check active sessions first
        if session_id in self.sessions:
            return self.sessions[session_id]

        # If not active, try completed sessions
        try:
            return self.storage.get_session(session_id)
        except ValueError:
            raise ValueError(f"Session {session_id} not found")

    def get_all_completed_sessions(self) -> Dict[int, Dict]:
        return self.storage.get_all_sessions()

    def get_completed_session(self, session_id: int) -> Dict:
        return self.storage.get_session(session_id)

    def _build_conversation_history(self, session: Dict) -> str:
        history = []
        questions = session["questions"]
        answers = session["answers"]

        for i in range(len(answers)):
            history.append(f"Q{i+1}: {questions[i]}")
            history.append(f"A{i+1}: {answers[i]}")

        return "\n".join(history)

    def _build_full_transcript(self, session: Dict) -> str:
        transcript = []
        questions = session["questions"]
        answers = session["answers"]

        for i in range(len(questions)):
            transcript.append(f"Question {i+1}: {questions[i]}")
            if i < len(answers):
                transcript.append(f"Answer {i+1}: {answers[i]}")

        return "\n\n".join(transcript)

