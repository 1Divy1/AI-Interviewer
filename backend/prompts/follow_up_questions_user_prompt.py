FOLLOW_UP_QUESTIONS_USER_PROMPT = """
We are conducting a structured interview about the topic: "{topic}".

Here is the interview so far (previous questions and user's answers):

{conversation_history}

Your task:
- Generate the NEXT interview question (question {next_index} out of 4)
- Make it deeper and more specific than ALL previous questions
- Explore a new meaningful branch or angle based on the user's answers
- Ensure the question logically follows the interview flow
- Avoid repeating questions already asked
- Keep the tone conversational and open-ended
- Do NOT provide multiple questions—ONLY one

Return ONLY the next question.
"""