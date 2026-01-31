from fastapi import APIRouter, Depends, HTTPException, File, UploadFile
from app.utils.file_parser import extract_text_from_file
from typing import List, Dict, Any
from app.services.ai_service import ai_service
from pydantic import BaseModel

router = APIRouter()

class ChatRequest(BaseModel):
    messages: List[Dict[str, str]]
    system_prompt: str = "You are a helpful career assistant."

class ResumeAnalysisRequest(BaseModel):
    resume_text: str

@router.post("/chat")
async def chat(request: ChatRequest):
    try:
        response = ai_service.chat_completion(
            messages=request.messages,
            system_prompt=request.system_prompt
        )
        return {"response": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/analyze-resume")
async def analyze_resume(request: ResumeAnalysisRequest):
    try:
        analysis = ai_service.analyze_resume(request.resume_text)
        return analysis
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/analyze-resume-file")
async def analyze_resume_file(file: UploadFile = File(...)):
    try:
        content = await file.read()
        text = extract_text_from_file(content, file.filename)
        if not text:
            raise HTTPException(status_code=400, detail="Could not extract text from file")
        
        analysis = ai_service.analyze_resume(text)
        return analysis
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
