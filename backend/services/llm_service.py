from groq import Groq
from backend.config import GROQ_API_KEY
from backend.prompts.first_question_user_prompt import FIRST_QUESTION_USER_PROMPT
from backend.prompts.follow_up_questions_user_prompt import FOLLOW_UP_QUESTIONS_USER_PROMPT
from backend.prompts.feedback_user_prompt import USER_PROMPT_FEEDBACK
from backend.prompts.system_prompt import SYSTEM_PROMPT


class LLMService:
    def __init__(self):
        self.client = Groq(api_key=GROQ_API_KEY)

    def get_system_prompt(self) -> str:
        return SYSTEM_PROMPT

    def get_first_question_prompt(self, topic: str) -> str:
        return FIRST_QUESTION_USER_PROMPT.format(topic=topic)

    def get_follow_up_prompt(self, topic: str, conversation_history: str, next_index: int) -> str:
        return FOLLOW_UP_QUESTIONS_USER_PROMPT.format(
            topic=topic,
            conversation_history=conversation_history,
            next_index=next_index
        )

    def get_feedback_prompt(self, transcript: str) -> str:
        return USER_PROMPT_FEEDBACK.format(transcript=transcript)

    def inference(self, user_prompt: str) -> str:
        try:
            response = self.client.chat.completions.create(
                model="llama-3.3-70b-versatile",
                messages=[
                    {"role": "system", "content": self.get_system_prompt()},
                    {"role": "user", "content": user_prompt}
                ],
                temperature=0.5,
                max_tokens=100
            )
            return response.choices[0].message.content
        except Exception as e:
            raise Exception(f"LLM inference failed: {str(e)}")
