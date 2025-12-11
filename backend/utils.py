import os


def get_next_session_id() -> int:
    """
    Generate the next sequential session ID.
    Reads from storage/session_counter.txt and increments by 1.
    Creates the file if it doesn't exist, starting from 1.

    Returns:
        int: The next available session ID
    """
    counter_file = os.path.join(os.path.dirname(__file__), 'storage', 'session_counter.txt')

    # Read current counter
    try:
        if os.path.exists(counter_file):
            with open(counter_file, 'r') as f:
                current_id = int(f.read().strip())
        else:
            current_id = 0
    except (FileNotFoundError, ValueError):
        current_id = 0

    # Increment and get new session ID
    new_session_id = current_id + 1

    # Write new counter back to file
    try:
        os.makedirs(os.path.dirname(counter_file), exist_ok=True)
        with open(counter_file, 'w') as f:
            f.write(str(new_session_id))
    except IOError as e:
        raise RuntimeError(f"Failed to update session counter: {e}")

    return new_session_id