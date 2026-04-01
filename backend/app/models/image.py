# app/models/image.py

from sqlalchemy import Column, Integer, String, ForeignKey
from app.database import Base

class Image(Base):
    __tablename__ = "images"

    id = Column(Integer, primary_key=True, index=True)
    input_path = Column(String)
    output_path = Column(String)
    user_id = Column(Integer, nullable=True)