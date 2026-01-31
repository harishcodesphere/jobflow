from typing import Optional, Any
from pydantic import BaseModel
from datetime import datetime

class ResumeBase(BaseModel):
    filename: Optional[str] = None
    content_text: Optional[str] = None
    analysis_results: Optional[Any] = None

class ResumeCreate(ResumeBase):
    filename: str
    content_text: str

class ResumeUpdate(ResumeBase):
    pass

class Resume(ResumeBase):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True
