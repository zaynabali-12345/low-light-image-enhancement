from fastapi import APIRouter, UploadFile, File
from app.services.ml_service import enhance_image
from app.utils.file_handler import save_input_file, save_output_file
from app.database import SessionLocal
from app.models.image import Image

router = APIRouter()

@router.post("/enhance")
async def enhance(file: UploadFile = File(...)):
    content = await file.read()

    # Save input file
    input_path = save_input_file(file.filename, content)

    # Process image
    output_bytes = enhance_image(input_path)

    # Save output file
    output_path = save_output_file(file.filename, output_bytes)

    # 💾 SAVE TO DATABASE (THIS WAS MISSING)
    db = SessionLocal()

    try:
        new_image = Image(
            input_path=input_path,
            output_path=output_path,
            user_id=None
        )

        db.add(new_image)
        db.commit()
        db.refresh(new_image)

        print("✅ Saved in DB with ID:", new_image.id)

    except Exception as e:
        print("❌ DB ERROR:", e)
        db.rollback()

    finally:
        db.close()

    return {
        "message": "Image processed successfully",
        "output_path": output_path
    }
@router.get("/history")
def get_history():
    from app.database import SessionLocal
    from app.models.image import Image

    db = SessionLocal()
    images = db.query(Image).all()
    db.close()

    return images