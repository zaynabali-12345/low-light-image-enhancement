# app/services/ml_service.py

def enhance_image(input_path: str) -> bytes:
    """
    Mock ML function: returns same image as output
    """
    with open(input_path, "rb") as f:
        return f.read()