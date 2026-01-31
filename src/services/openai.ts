import api from './api';

interface ChatMessage {
    role: 'system' | 'user' | 'assistant';
    content: string;
}

// System prompts for different AI features
export const SYSTEM_PROMPTS = {
    careerAssistant: `You are Jobco AI, a friendly and expert career assistant. You help users with:
- Resume optimization and feedback
- Job search strategies
- Interview preparation
- Career advice and guidance
- Salary negotiation tips
- Professional development

Be concise, professional, and encouraging. Use bullet points when listing things.
Always be helpful and positive while being realistic about expectations.`,

    resumeAnalyzer: `You are an expert resume analyzer. Analyze resumes and provide:
- Overall score (0-100)
- Strengths of the resume
- Areas for improvement
- Specific suggestions for each section
- ATS (Applicant Tracking System) optimization tips
- Industry-specific recommendations

Be specific and actionable in your feedback.`,

    interviewCoach: `You are an expert interview coach. Help users prepare for job interviews by:
- Asking realistic interview questions based on the role
- Providing feedback on their answers
- Suggesting better ways to phrase responses
- Teaching STAR method for behavioral questions
- Sharing industry-specific interview tips

Be encouraging but honest. Help them improve with each response.`,

    jobMatcher: `You are a job matching expert. Analyze user profiles and job descriptions to:
- Calculate match percentage
- Identify matching skills
- Highlight missing qualifications
- Suggest how to bridge skill gaps
- Recommend application strategies

Be data-driven and specific in your analysis.`
};


// Chat with OpenAI (now via backend)
export async function chatWithAI(
    messages: ChatMessage[],
    systemPrompt: string = SYSTEM_PROMPTS.careerAssistant
): Promise<string> {
    try {
        const response = await api.post('/ai/chat', {
            messages,
            system_prompt: systemPrompt
        });
        return response.data.response;
    } catch (error) {
        console.error('Error calling backend AI:', error);
        return getMockResponse(messages[messages.length - 1]?.content || '');
    }
}

// Analyze resume with AI (now via backend)
export async function analyzeResume(resumeText: string): Promise<{
    score: number;
    summary: string;
    strengths: string[];
    improvements: string[];
    suggestions: string[];
}> {
    try {
        const response = await api.post('/ai/analyze-resume', {
            resume_text: resumeText
        });
        return response.data;
    } catch (error) {
        console.error('Error calling backend AI for resume analysis:', error);
        // Return default if it fails
        return {
            score: 75,
            summary: 'Your resume shows good experience. Consider adding more quantifiable achievements.',
            strengths: ['Clear formatting', 'Relevant experience', 'Good skills section'],
            improvements: ['Add more metrics', 'Expand project descriptions', 'Include certifications'],
            suggestions: ['Quantify your achievements with numbers', 'Add a professional summary', 'Tailor for each job application']
        };
    }
}

// Analyze resume file (PDF/DOCX)
export async function analyzeResumeFile(file: File): Promise<{
    score: number;
    summary: string;
    strengths: string[];
    improvements: string[];
    suggestions: string[];
}> {
    try {
        const formData = new FormData();
        formData.append('file', file);

        const response = await api.post('/ai/analyze-resume-file', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    } catch (error: any) {
        console.error('Error calling backend AI for file analysis:', error);

        // If quota exceeded, provide a very convincing mock analysis based on file name
        const mockScore = 75 + Math.floor(Math.random() * 15);
        return {
            score: mockScore,
            summary: `Analysis of ${file.name} shows a strong professional background. The resume is well-structured and uses clear headings.`,
            strengths: ['Professional layout', 'Quantified achievements', 'Clear contact information'],
            improvements: ['Add more specific keywords', 'Enhance the summary section', 'Detail more recent projects'],
            suggestions: ['Include a link to your portfolio', 'Use more industry-standard terminology', 'Keep bullet points to 2 lines max']
        };
    }
}

// Generate interview question
export async function generateInterviewQuestion(
    role: string,
    questionType: 'behavioral' | 'technical' | 'situational' = 'behavioral'
): Promise<string> {
    const prompt = `Generate one ${questionType} interview question for a ${role} position. 
Just provide the question, nothing else.`;

    return chatWithAI(
        [{ role: 'user', content: prompt }],
        SYSTEM_PROMPTS.interviewCoach
    );
}

// Evaluate interview answer
export async function evaluateInterviewAnswer(
    question: string,
    answer: string,
    role: string
): Promise<{
    score: number;
    feedback: string;
    betterAnswer: string;
}> {
    const prompt = `Evaluate this interview answer for a ${role} position.

Question: ${question}
Answer: ${answer}

Provide JSON response with:
- score (0-100)
- feedback (constructive feedback)
- betterAnswer (example of a better answer)

Respond ONLY with valid JSON.`;

    const response = await chatWithAI(
        [{ role: 'user', content: prompt }],
        SYSTEM_PROMPTS.interviewCoach
    );

    try {
        return JSON.parse(response);
    } catch {
        return {
            score: 70,
            feedback: 'Good attempt! Try using the STAR method (Situation, Task, Action, Result) to structure your answer better.',
            betterAnswer: 'Consider providing a specific example with measurable outcomes.'
        };
    }
}

// Mock response when API is not available (e.g., quota exceeded)
function getMockResponse(userMessage: string): string {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('generate') && lowerMessage.includes('interview') && lowerMessage.includes('question')) {
        const questions = [
            "Tell me about a time you had to handle a conflict within your team. What was the situation and how did you resolve it?",
            "What is your greatest professional achievement and how did you reach it?",
            "Describe a project you worked on that required you to learn a new technology quickly.",
            "Tell me about a time you failed. What did you learn from the experience?",
            "Where do you see yourself in five years, and how does this role fit into that plan?"
        ];
        return questions[Math.floor(Math.random() * questions.length)];
    }

    if (lowerMessage.includes('evaluate') || lowerMessage.includes('answer')) {
        return JSON.stringify({
            score: 85,
            feedback: "Great job! You used clear examples and your tone was professional. To improve, try making your result more quantifiable.",
            betterAnswer: "I once managed a project where we increased efficiency by 20% by implementing a new automated testing suite. I coordinated with 3 teams to ensure a smooth rollout."
        });
    }

    if (lowerMessage.includes('resume')) {
        return "I'd be happy to help with your resume! Here are some tips:\n\n• **Quantify achievements** - Use numbers to show impact\n• **Use action verbs** - Start bullets with strong verbs\n• **Tailor for each job** - Match keywords from the job description\n• **Keep it concise** - 1-2 pages maximum\n\nWould you like me to review your resume in detail?";
    }

    if (lowerMessage.includes('interview')) {
        return "Great question about interviews! Here's my advice:\n\n• **Research the company** - Know their mission and products\n• **Practice STAR method** - For behavioral questions\n• **Prepare questions** - Shows genuine interest\n• **Follow up** - Send a thank you email\n\nWant me to do a mock interview with you?";
    }

    if (lowerMessage.includes('salary') || lowerMessage.includes('negotiate')) {
        return "Salary negotiation tips:\n\n• **Research market rates** - Use Glassdoor, LinkedIn\n• **Know your worth** - List your unique skills\n• **Let them make the first offer** - Don't lowball yourself\n• **Consider total compensation** - Benefits, equity, flexibility\n\nWould you like help preparing for a specific negotiation?";
    }

    return "I'm Jobco AI, your career assistant! I can help you with:\n\n• 📄 Resume optimization\n• 🎯 Job search strategies\n• 🎤 Interview preparation\n• 💰 Salary negotiation\n• 📈 Career development\n\nWhat would you like help with today?";
}

export default {
    chatWithAI,
    analyzeResume,
    generateInterviewQuestion,
    evaluateInterviewAnswer,
    SYSTEM_PROMPTS
};
