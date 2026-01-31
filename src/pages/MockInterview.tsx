import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    GraduationCap,
    Play,
    Mic,
    Video,
    Clock,
    Star,
    ArrowRight,
    Pause,
    SkipForward,
} from 'lucide-react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ProgressRing } from '../components/ui/ProgressRing';
import { DashboardLayout } from './DashboardLayout';
import { generateInterviewQuestion, evaluateInterviewAnswer } from '../services/openai';
import './MockInterview.css';

const interviewTypes = [
    {
        id: 'behavioral',
        title: 'Behavioral Interview',
        description: 'Practice common behavioral questions with STAR method guidance',
        duration: '30 min',
        difficulty: 'Medium',
        questions: 8,
        icon: '🎯',
    },
    {
        id: 'technical',
        title: 'Technical Interview',
        description: 'Code challenges and system design questions',
        duration: '45 min',
        difficulty: 'Hard',
        questions: 5,
        icon: '💻',
    },
    {
        id: 'hr',
        title: 'HR Round',
        description: 'Salary negotiation, culture fit, and general questions',
        duration: '20 min',
        difficulty: 'Easy',
        questions: 10,
        icon: '👔',
    },
    {
        id: 'case',
        title: 'Case Study',
        description: 'Problem-solving and analytical thinking exercises',
        duration: '40 min',
        difficulty: 'Hard',
        questions: 3,
        icon: '📊',
    },
];

const pastInterviews = [
    { id: 1, type: 'Behavioral', score: 85, date: 'Jan 28', duration: '28 min' },
    { id: 2, type: 'Technical', score: 72, date: 'Jan 25', duration: '42 min' },
    { id: 3, type: 'HR Round', score: 92, date: 'Jan 22', duration: '18 min' },
];

export function MockInterview() {
    const [selectedType, setSelectedType] = useState<string | null>(null);
    const [isInterviewing, setIsInterviewing] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [questionText, setQuestionText] = useState('');
    const [loading, setLoading] = useState(false);
    const [feedback, setFeedback] = useState<any>(null);

    const startInterview = async () => {
        setIsInterviewing(true);
        setCurrentQuestion(1);
        setLoading(true);
        try {
            const q = await generateInterviewQuestion('Software Engineer', selectedType as any);
            setQuestionText(q);
        } catch (error) {
            console.error(error);
            setQuestionText("Tell me about a challenging project you worked on.");
        } finally {
            setLoading(false);
        }
    };

    const handleNextQuestion = async () => {
        if (currentQuestion < 8) {
            setCurrentQuestion(prev => prev + 1);
            setLoading(true);
            setFeedback(null);
            try {
                const q = await generateInterviewQuestion('Software Engineer', selectedType as any);
                setQuestionText(q);
            } finally {
                setLoading(false);
            }
        }
    };

    const handleAnswer = async () => {
        // Mock answer for now since we don't have real speech-to-text here
        const mockAnswer = "I would handle the situation by first understanding the root cause of the conflict. Then I would have a private conversation with the team member to understand their perspective. Finally, I would work with them to create a plan to improve their performance.";

        setLoading(true);
        try {
            const result = await evaluateInterviewAnswer(questionText, mockAnswer, 'Software Engineer');
            setFeedback(result);
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="mock-interview">
                {!isInterviewing ? (
                    <>
                        {/* Header */}
                        <header className="page-header">
                            <div>
                                <h1 className="page-title">AI Mock Interviews</h1>
                                <p className="page-subtitle">Practice with realistic AI interviews and get instant feedback</p>
                            </div>
                        </header>

                        {/* Interview Types */}
                        <section className="interview-types">
                            <h2 className="section-title">Choose Interview Type</h2>
                            <div className="types-grid">
                                {interviewTypes.map((type, index) => (
                                    <motion.div
                                        key={type.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <Card
                                            className={`type-card ${selectedType === type.id ? 'selected' : ''}`}
                                            onClick={() => setSelectedType(type.id)}
                                        >
                                            <CardContent>
                                                <div className="type-icon">{type.icon}</div>
                                                <h3 className="type-title">{type.title}</h3>
                                                <p className="type-description">{type.description}</p>
                                                <div className="type-meta">
                                                    <span><Clock size={14} /> {type.duration}</span>
                                                    <span className={`difficulty ${type.difficulty.toLowerCase()}`}>
                                                        {type.difficulty}
                                                    </span>
                                                </div>
                                                <div className="type-questions">
                                                    {type.questions} questions
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                ))}
                            </div>

                            {selectedType && (
                                <motion.div
                                    className="start-section"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    <Button variant="gold" size="lg" icon={<Play size={20} />} onClick={startInterview}>
                                        Start Interview
                                    </Button>
                                </motion.div>
                            )}
                        </section>

                        {/* Past Interviews */}
                        <section className="past-interviews">
                            <Card>
                                <CardHeader
                                    title="Recent Practice Sessions"
                                    subtitle="Review your past performance"
                                    icon={<Star size={20} />}
                                />
                                <CardContent>
                                    <div className="past-list">
                                        {pastInterviews.map((interview) => (
                                            <div key={interview.id} className="past-item">
                                                <div className="past-info">
                                                    <div className="past-type">{interview.type}</div>
                                                    <div className="past-meta">
                                                        {interview.date} • {interview.duration}
                                                    </div>
                                                </div>
                                                <div className="past-score">
                                                    <ProgressRing value={interview.score} size={60} strokeWidth={5} />
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => alert(`Reviewing past ${interview.type} session (Score: ${interview.score}%)`)}
                                                >
                                                    Review
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </section>
                    </>
                ) : (
                    <div className="interview-room">
                        {/* Interview Header */}
                        <div className="interview-header">
                            <div className="interview-progress">
                                <span>Question {currentQuestion} of 8</span>
                                <div className="progress-bar">
                                    <div
                                        className="progress-fill"
                                        style={{ width: `${(currentQuestion / 8) * 100}%` }}
                                    />
                                </div>
                            </div>
                            <div className="interview-controls">
                                <Button variant="ghost" size="sm" icon={<Pause size={16} />}>
                                    Pause
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    icon={<SkipForward size={16} />}
                                    onClick={handleNextQuestion}
                                >
                                    Skip
                                </Button>
                            </div>
                        </div>

                        {/* Interview Content */}
                        <div className="interview-content">
                            <Card className="interviewer-card">
                                <CardContent>
                                    <div className="interviewer">
                                        <div className="interviewer-avatar">
                                            <GraduationCap size={32} />
                                        </div>
                                        <div className="interviewer-info">
                                            <span className="interviewer-name">AI Interviewer</span>
                                            <span className="interviewer-role">Senior HR Manager</span>
                                        </div>
                                    </div>
                                    <div className="question">
                                        {loading ? (
                                            <p className="animate-pulse">Thinking...</p>
                                        ) : (
                                            <p>"{questionText}"</p>
                                        )}
                                    </div>
                                    <div className="hints">
                                        <h4>💡 Tips</h4>
                                        <ul>
                                            <li>Use the STAR method (Situation, Task, Action, Result)</li>
                                            <li>Be specific about your actions</li>
                                            <li>Focus on positive outcomes</li>
                                        </ul>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="response-card">
                                <CardContent>
                                    <h3>Your Response</h3>
                                    {feedback ? (
                                        <div className="feedback-result">
                                            <div className="flex items-center gap-4 mb-4">
                                                <ProgressRing value={feedback.score} size={60} />
                                                <div>
                                                    <h4 className="font-bold text-lg">Score: {feedback.score}/100</h4>
                                                    <p className="text-silver text-sm">{feedback.feedback}</p>
                                                </div>
                                            </div>
                                            <div className="bg-white/5 p-4 rounded-lg">
                                                <h5 className="text-gold text-sm font-semibold mb-2">Better Answer Suggestion:</h5>
                                                <p className="text-sm italic text-gray-400">"{feedback.betterAnswer}"</p>
                                            </div>
                                            <Button
                                                variant="gold"
                                                className="w-full mt-4"
                                                onClick={() => {
                                                    setFeedback(null);
                                                    handleNextQuestion();
                                                }}
                                            >
                                                Next Question <ArrowRight size={18} />
                                            </Button>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="response-area">
                                                <div className="mic-button recording">
                                                    <Mic size={32} />
                                                </div>
                                                <p className="recording-text">Recording... 0:12</p>
                                                <p className="response-text">
                                                    (Recording in progress...)
                                                </p>
                                            </div>
                                            <div className="response-actions">
                                                <Button variant="silver" icon={<Video size={18} />}>
                                                    Enable Video
                                                </Button>
                                                <Button
                                                    variant="gold"
                                                    icon={<ArrowRight size={18} />}
                                                    onClick={handleAnswer}
                                                    disabled={loading}
                                                >
                                                    {loading ? 'Evaluating...' : 'Submit Answer'}
                                                </Button>
                                            </div>
                                        </>
                                    )}
                                </CardContent>
                            </Card>
                        </div>

                        {/* End Interview */}
                        <div className="end-interview">
                            <Button
                                variant="ghost"
                                onClick={() => {
                                    setIsInterviewing(false);
                                    setSelectedType(null);
                                    setFeedback(null);
                                }}
                            >
                                End Interview
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
