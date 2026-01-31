import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles, Bot, User, RefreshCw } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { DashboardLayout } from './DashboardLayout';
import { chatWithAI, SYSTEM_PROMPTS } from '../services/openai';
import './AIChat.css';

interface Message {
    id: number;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

const suggestedPrompts = [
    'How can I improve my resume for ML roles?',
    'What are top interview questions for Data Scientists?',
    'Help me write a cover letter for Google',
    'What skills should I learn for AI/ML in 2024?',
];

export function AIChat() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            role: 'assistant',
            content: "Hi! I'm Jobco AI, your career assistant. I can help you with resume tips, interview prep, job search strategies, and career advice. What would you like to know?",
            timestamp: new Date(),
        },
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const sendMessage = async (text: string) => {
        if (!text.trim()) return;

        const userMessage: Message = {
            id: Date.now(),
            role: 'user',
            content: text,
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        try {
            // Get conversation history for context
            const conversationHistory = messages.map(m => ({
                role: m.role as 'user' | 'assistant',
                content: m.content
            }));

            // Add current message
            conversationHistory.push({ role: 'user', content: text });

            // Call OpenAI
            const response = await chatWithAI(conversationHistory, SYSTEM_PROMPTS.careerAssistant);

            const aiMessage: Message = {
                id: Date.now(),
                role: 'assistant',
                content: response,
                timestamp: new Date(),
            };

            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            console.error('Error getting AI response:', error);
            const errorMessage: Message = {
                id: Date.now(),
                role: 'assistant',
                content: "I'm sorry, I encountered an error. Please try again.",
                timestamp: new Date(),
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        sendMessage(input);
    };

    return (
        <DashboardLayout>
            <div className="ai-chat">
                {/* Header */}
                <header className="page-header">
                    <div>
                        <h1 className="page-title">Jobco AI Assistant</h1>
                        <p className="page-subtitle">Get personalized career advice powered by OpenAI</p>
                    </div>
                    <Button
                        variant="ghost"
                        icon={<RefreshCw size={18} />}
                        onClick={() => setMessages([messages[0]])}
                    >
                        New Chat
                    </Button>
                </header>

                {/* Chat Container */}
                <Card className="chat-container">
                    {/* Messages */}
                    <div className="chat-messages">
                        {messages.map((message, index) => (
                            <motion.div
                                key={message.id}
                                className={`message ${message.role}`}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <div className="message-avatar">
                                    {message.role === 'assistant' ? (
                                        <Bot size={18} />
                                    ) : (
                                        <User size={18} />
                                    )}
                                </div>
                                <div className="message-content">
                                    <div className="message-header">
                                        <span className="message-sender">
                                            {message.role === 'assistant' ? 'Jobco AI' : 'You'}
                                        </span>
                                        <span className="message-time">
                                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                    <div className="message-text">
                                        {message.content.split('\n').map((line, i) => (
                                            <p key={i}>{line}</p>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}

                        {isTyping && (
                            <div className="message assistant">
                                <div className="message-avatar">
                                    <Bot size={18} />
                                </div>
                                <div className="message-content">
                                    <div className="typing-indicator">
                                        <span></span><span></span><span></span>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Suggested Prompts */}
                    {messages.length === 1 && (
                        <div className="suggested-prompts">
                            {suggestedPrompts.map((prompt, index) => (
                                <button
                                    key={index}
                                    className="prompt-chip"
                                    onClick={() => sendMessage(prompt)}
                                >
                                    <Sparkles size={14} />
                                    {prompt}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Input */}
                    <form className="chat-input-form" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask about resumes, interviews, job search..."
                            className="chat-input"
                        />
                        <Button type="submit" variant="gold" icon={<Send size={18} />} disabled={!input.trim() || isTyping}>
                            Send
                        </Button>
                    </form>
                </Card>
            </div>
        </DashboardLayout>
    );
}
