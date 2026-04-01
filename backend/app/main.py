from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles   # ✅ ADD THIS
from app.routes import image
from app.database import engine, Base
from app.models import user, image as image_model

app = FastAPI()

# ✅ CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "Backend is working 🚀"}

# ✅ CREATE TABLES
Base.metadata.create_all(bind=engine)

# ✅ SERVE IMAGES
app.mount("/outputs", StaticFiles(directory="outputs"), name="outputs")

# ✅ ROUTES
app.include_router(image.router, prefix="/image", tags=["Image"])