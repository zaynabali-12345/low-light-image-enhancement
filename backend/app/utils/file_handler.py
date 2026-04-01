# app/utils/file_handler.py

import os

UPLOAD_DIR = "uploads"
OUTPUT_DIR = "outputs"

os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(OUTPUT_DIR, exist_ok=True)


def save_input_file(filename: str, content: bytes) -> str:
    path = os.path.join(UPLOAD_DIR, filename)
    with open(path, "wb") as f:
        f.write(content)
    return path


def save_output_file(filename: str, content: bytes) -> str:
    output_filename = f"enhanced_{filename}"
    path = os.path.join(OUTPUT_DIR, output_filename)
    with open(path, "wb") as f:
        f.write(content)
    return path