import json
import os
from typing import Dict, List


class SessionStorage:
    def __init__(self, file_path: str):
        self.file_path = file_path
        self._ensure_file_exists()

    def _ensure_file_exists(self):
        os.makedirs(os.path.dirname(self.file_path), exist_ok=True)
        if not os.path.exists(self.file_path):
            with open(self.file_path, 'w') as f:
                json.dump({}, f)

    def save_session(self, session_id: int, session_data: Dict):
        try:
            sessions = self._load_all_sessions()
            sessions[str(session_id)] = session_data

            with open(self.file_path, 'w') as f:
                json.dump(sessions, f, indent=2)
        except Exception as e:
            raise Exception(f"Failed to save session {session_id}: {str(e)}")

    def get_session(self, session_id: int) -> Dict:
        sessions = self._load_all_sessions()
        session_key = str(session_id)

        if session_key not in sessions:
            raise ValueError(f"Session {session_id} not found")

        return sessions[session_key]

    def get_all_sessions(self) -> Dict[int, Dict]:
        sessions = self._load_all_sessions()
        return {int(k): v for k, v in sessions.items()}

    def _load_all_sessions(self) -> Dict[str, Dict]:
        try:
            with open(self.file_path, 'r') as f:
                return json.load(f)
        except (json.JSONDecodeError, FileNotFoundError):
            return {}