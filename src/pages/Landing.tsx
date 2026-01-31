import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Upload,
    Play,
    FileSearch,
    Target,
    Zap,
    GraduationCap,
    ArrowRight,
    Star,
    Check,
    Sparkles,
    X,
    Download,
} from 'lucide-react';

import { usePWA } from '../hooks/usePWA';

import typingBg from '../assets/typing-bg.png';
import goldWavesBg from '../assets/gold-waves-bg.png';
import goldNetworkBg from '../assets/gold-network-bg.png';
import './Landing.css';

// Navigation links
const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '/pricing', label: 'Pricing' },
];

// Features data
const features = [
    {
        icon: FileSearch,
        title: 'AI Resume Optimizer',
        description: 'Get instant AI analysis with actionable suggestions to make your resume ATS-friendly.',
    },
    {
        icon: Target,
        title: 'Smart Job Matching',
        description: 'AI scans thousands of jobs and matches you with opportunities that fit perfectly.',
    },
    {
        icon: Zap,
        title: '1-Click Auto-Apply',
        description: 'Apply to multiple jobs instantly. AI fills forms and submits applications.',
    },
    {
        icon: GraduationCap,
        title: 'AI Mock Interviews',
        description: 'Practice with realistic AI interviewers and get instant feedback.',
    },
];

// Testimonials data
const testimonials = [
    {
        name: 'Rahul Sharma',
        role: 'ML Engineer @ Google',
        content: 'JobFlow AI helped me land my dream job within 2 weeks. The mock interviews were incredibly realistic!',
        rating: 5,
    },
    {
        name: 'Priya Patel',
        role: 'SDE @ Amazon',
        content: 'The resume optimizer found issues I never knew existed. My callback rate increased by 300%.',
        rating: 5,
    },
    {
        name: 'Arun Kumar',
        role: 'Data Scientist @ Microsoft',
        content: 'Auto-apply saved me hours every week. Applied to 50+ jobs while focusing on interview prep.',
        rating: 5,
    },
];

// Stats
const stats = [
    { value: '50K+', label: 'Jobs Applied' },
    { value: '23%', label: 'Success Rate' },
    { value: '4.5hrs', label: 'Saved Weekly' },
    { value: '10K+', label: 'Happy Users' },
];

// Typing animation text
const typingTexts = [
    'Finding your perfect job...',
    'Optimizing your resume...',
    'Preparing for interviews...',
    'Submitting applications...',
];

export function Landing() {
    const [currentText, setCurrentText] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [showDemo, setShowDemo] = useState(false);
    const { isInstallable, installApp } = usePWA();

    // Typing animation effect
    useEffect(() => {
        const text = typingTexts[currentText];
        const typingSpeed = isDeleting ? 30 : 70;

        const timer = setTimeout(() => {
            if (!isDeleting) {
                if (displayText.length < text.length) {
                    setDisplayText(text.slice(0, displayText.length + 1));
                } else {
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                if (displayText.length > 0) {
                    setDisplayText(text.slice(0, displayText.length - 1));
                } else {
                    setIsDeleting(false);
                    setCurrentText((prev) => (prev + 1) % typingTexts.length);
                }
            }
        }, typingSpeed);

        return () => clearTimeout(timer);
    }, [displayText, isDeleting, currentText]);

    return (
        <div className="landing">
            {/* Navigation */}
            <nav className="nav">
                <div className="nav-container">
                    <Link to="/" className="nav-logo">
                        <img src="/pwa-192x192.png" alt="Logo" style={{ width: '32px', height: '32px', borderRadius: '6px' }} />
                        <span className="logo-text">Jobco<span className="logo-ai">AI</span></span>
                    </Link>

                    <div className="nav-links">
                        {navLinks.map((link) => (
                            <a key={link.href} href={link.href} className="nav-link">
                                {link.label}
                            </a>
                        ))}
                    </div>

                    <div className="nav-actions">
                        {isInstallable && (
                            <button
                                className="nav-cta"
                                onClick={installApp}
                                style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(212,175,55,0.4)', display: 'flex', alignItems: 'center', gap: '8px' }}
                            >
                                <Download size={16} /> Install App
                            </button>
                        )}
                        <Link to="/login" className="nav-signin">Sign In</Link>
                        <Link to="/signup">
                            <button className="nav-cta">Get Started</button>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section - No Glass Box, Seamless Background */}
            <section className="hero">
                {/* Background Image with Animation */}
                <div className="hero-bg">
                    <img src={typingBg} alt="" className="hero-bg-image" />
                    <div className="hero-bg-overlay" />
                </div>

                {/* Glowing orbs */}
                <div className="glow-orb glow-orb-1" />
                <div className="glow-orb glow-orb-2" />
                <div className="glow-orb glow-orb-3" />

                {/* Hero Content - No Container Box */}
                <div className="hero-content">
                    {/* Badge */}
                    <motion.div
                        className="hero-badge"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Sparkles size={14} />
                        AI-Powered Career Platform
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                        className="hero-title"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                    >
                        Land Your
                        <br />
                        <span className="text-gold">Dream Job</span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        className="hero-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        With <span className="text-white-glow">AI-Powered Intelligence</span>
                    </motion.p>

                    {/* Description */}
                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        Stop wasting time on job boards. Let AI find, apply, and prepare you for
                        <br />
                        interviews automatically.
                    </motion.p>

                    {/* Typing Animation */}
                    <motion.div
                        className="typing-container"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <span className="typing-text">{displayText}</span>
                        <span className="typing-cursor">|</span>
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div
                        className="hero-buttons"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                    >
                        <Link to="/signup">
                            <button className="btn-primary">
                                <Upload size={18} />
                                Upload Resume
                            </button>
                        </Link>
                        <button
                            className="btn-secondary"
                            onClick={() => setShowDemo(true)}
                        >
                            <Play size={18} />
                            Watch Demo
                        </button>
                    </motion.div>

                    {/* Trust badges */}
                    <motion.div
                        className="hero-trust"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        <span className="trust-text">Trusted by professionals at</span>
                        <div className="trust-logos">
                            <span>Google</span>
                            <span>Amazon</span>
                            <span>Microsoft</span>
                            <span>Meta</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section - With Gold Waves Background */}
            <section className="stats-section">
                <div className="section-bg waves-bg">
                    <img src={goldWavesBg} alt="" className="section-bg-image" />
                    <div className="section-bg-overlay" />
                </div>
                <div className="stats-container">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            className="stat-item"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <span className="stat-value">{stat.value}</span>
                            <span className="stat-label">{stat.label}</span>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* How It Works - With Gold Waves Background */}
            <section id="how-it-works" className="how-section">
                <div className="section-bg waves-bg">
                    <img src={goldWavesBg} alt="" className="section-bg-image rotate" />
                    <div className="section-bg-overlay" />
                </div>
                <div className="section-container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="section-title">
                            How <span className="text-gold">Jobco</span> Works
                        </h2>
                        <p className="section-subtitle">Three simple steps to your dream job</p>
                    </motion.div>

                    <div className="steps">
                        {[
                            { num: '01', title: 'Upload Resume', desc: 'Drop your resume and let AI analyze it' },
                            { num: '02', title: 'AI Matches Jobs', desc: 'Get personalized job recommendations' },
                            { num: '03', title: 'Auto-Apply', desc: 'One click to apply everywhere' },
                        ].map((step, index) => (
                            <motion.div
                                key={step.num}
                                className="step"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                            >
                                <div className="step-number">{step.num}</div>
                                <h3 className="step-title">{step.title}</h3>
                                <p className="step-desc">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section - With Gold Waves Background */}
            <section id="features" className="features-section">
                <div className="section-bg waves-bg">
                    <img src={goldWavesBg} alt="" className="section-bg-image" />
                    <div className="section-bg-overlay" />
                </div>
                <div className="section-container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="section-title">
                            Powerful <span className="text-gold">Features</span>
                        </h2>
                        <p className="section-subtitle">Everything you need to land the job</p>
                    </motion.div>

                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                className="feature-card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="feature-icon">
                                    <feature.icon size={24} />
                                </div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-desc">{feature.description}</p>
                                <a href="#" className="feature-link">
                                    Learn more <ArrowRight size={14} />
                                </a>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section id="testimonials" className="testimonials-section">
                <div className="section-bg waves-bg">
                    <img src={goldWavesBg} alt="" className="section-bg-image rotate" />
                    <div className="section-bg-overlay" />
                </div>
                <div className="section-container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="section-title">
                            What Our <span className="text-gold">Users</span> Say
                        </h2>
                    </motion.div>

                    <div className="testimonials-grid">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={testimonial.name}
                                className="testimonial-card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="testimonial-stars">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} size={16} fill="#D4AF37" color="#D4AF37" />
                                    ))}
                                </div>
                                <p className="testimonial-content">"{testimonial.content}"</p>
                                <div className="testimonial-author">
                                    <div className="author-avatar">{testimonial.name.charAt(0)}</div>
                                    <div>
                                        <div className="author-name">{testimonial.name}</div>
                                        <div className="author-role">{testimonial.role}</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section - With Gold Waves AND Network Background */}
            <section className="cta-section">
                {/* Layer 1: Gold Waves */}
                <div className="section-bg waves-bg">
                    <img src={goldWavesBg} alt="" className="section-bg-image" />
                    <div className="section-bg-overlay" />
                </div>
                {/* Layer 2: Gold Network on top */}
                <div className="section-bg network-bg">
                    <img src={goldNetworkBg} alt="" className="section-bg-image" />
                    <div className="section-bg-overlay light" />
                </div>
                <div className="cta-content">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="cta-title">Ready to Transform Your Job Search?</h2>
                        <p className="cta-subtitle">Join thousands who've already landed their dream jobs</p>
                        <Link to="/signup">
                            <button className="btn-primary btn-lg">
                                Start Free Trial <ArrowRight size={18} />
                            </button>
                        </Link>
                        <p className="cta-note">
                            <Check size={16} /> No credit card required
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Footer - With Gold Waves AND Network Background */}
            <footer className="footer">
                {/* Layer 1: Gold Waves */}
                <div className="section-bg waves-bg">
                    <img src={goldWavesBg} alt="" className="section-bg-image rotate" />
                    <div className="section-bg-overlay" />
                </div>
                {/* Layer 2: Gold Network on top */}
                <div className="section-bg network-bg">
                    <img src={goldNetworkBg} alt="" className="section-bg-image" />
                    <div className="section-bg-overlay dark" />
                </div>
                <div className="footer-container">
                    <div className="footer-brand">
                        <div className="nav-logo">
                            <div className="logo-icon">J</div>
                            <span className="logo-text">Jobco</span>
                        </div>
                        <p className="footer-desc">AI-powered job search automation for the modern professional.</p>
                    </div>

                    <div className="footer-links">
                        <div className="footer-col">
                            <h4>Product</h4>
                            <a href="#">Features</a>
                            <a href="#">Pricing</a>
                            <a href="#">Resume</a>
                        </div>
                        <div className="footer-col">
                            <h4>Company</h4>
                            <a href="#">About</a>
                            <a href="#">Blog</a>
                            <a href="#">Careers</a>
                        </div>
                        <div className="footer-col">
                            <h4>Legal</h4>
                            <a href="#">Privacy</a>
                            <a href="#">Terms</a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2025 Jobco. All rights reserved.</p>
                </div>
            </footer>
            {/* Video Demo Modal */}
            {showDemo && (
                <div className="video-modal-overlay" onClick={() => setShowDemo(false)}>
                    <motion.div
                        className="video-modal-content"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button className="video-modal-close" onClick={() => setShowDemo(false)}>
                            <X size={24} /> Close
                        </button>
                        <div className="video-responsive">
                            <iframe
                                width="853"
                                height="480"
                                src={`https://www.youtube.com/embed/Pjh6u9U_w1k?autoplay=1`}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                title="JobFlow AI Demo"
                            />
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
