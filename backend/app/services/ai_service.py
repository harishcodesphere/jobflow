from openai import OpenAI
from app.core.config import settings
import json

class AIService:
    def __init__(self):
        self.client = OpenAI(api_key=settings.get_openai_api_key)

    def chat_completion(self, messages, system_prompt="You are a helpful career assistant.", model="gpt-4o-mini"):
        full_messages = [
            {"role": "system", "content": system_prompt},
            *messages
        ]
        response = self.client.chat.completions.create(
            model=model,
            messages=full_messages,
            temperature=0.7,
        )
        return response.choices[0].message.content

    def analyze_resume(self, resume_text: str):
        prompt = f"""Analyze this resume and provide a JSON response with:
- score (0-100)
- summary (2-3 sentences)
- strengths (array of 3-5 strengths)
- improvements (array of 3-5 areas to improve)
- suggestions (array of 3-5 specific actionable suggestions)

Resume:
{resume_text}

Respond ONLY with valid JSON, no markdown."""
        
        response = self.chat_completion(
            messages=[{"role": "user", "content": prompt}],
            system_prompt="You are an expert resume analyzer."
        )
        
        try:
            # Clean possible markdown formatting if AI includes it
            if "```json" in response:
                response = response.split("```json")[1].split("```")[0].strip()
            elif "```" in response:
                response = response.split("```")[1].split("```")[0].strip()
            
            return json.loads(response)
        except Exception:
            return {
                "score": 0,
                "summary": "Failed to analyze resume.",
                "strengths": [],
                "improvements": [],
                "suggestions": []
            }

ai_service = AIService()
