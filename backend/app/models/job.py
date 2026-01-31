from sqlalchemy import Column, Integer, String, Text, DateTime, Float
from sqlalchemy.sql import func
from app.db.base_class import Base

class Job(Base):
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    company = Column(String, index=True)
    location = Column(String)
    description = Column(Text)
    salary_range = Column(String)
    job_type = Column(String) # Full-time, Part-time, etc.
    created_at = Column(DateTime(timezone=True), server_default=func.now())
