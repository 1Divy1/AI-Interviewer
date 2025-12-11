import os
from dotenv import load_dotenv

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
if not GROQ_API_KEY:
    raise ValueError("GROQ_API_KEY is not set. Check your .env file.")

SESSIONS_FILE_PATH = os.path.join(os.path.dirname(__file__), "storage", "sessions.json")
