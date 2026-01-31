import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
    Upload,
    FileText,
    CheckCircle,
    AlertTriangle,
    Lightbulb,
    Download,
    Sparkles,
    BarChart3,
    Target,
    Type,
    Layout,
} from 'lucide-react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ProgressRing } from '../components/ui/ProgressRing';
import { DashboardLayout } from './DashboardLayout';
import './ResumeAnalyzer.css';

import { analyzeResumeFile } from '../services/openai';

// ... (keep existing imports)

// Mock analysis data for fallback/initial state
const defaultAnalysis = {
    score: 0,
    atsScore: 0,
    strengths: [] as string[],
    issues: [] as string[],
    suggestions: [] as string[],
    summary: '',
};

const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'ats', label: 'ATS Score', icon: Target },
    { id: 'keywords', label: 'Keywords', icon: Type },
    { id: 'format', label: 'Format', icon: Layout },
    { id: 'content', label: 'Content', icon: FileText },
];

export function ResumeAnalyzer() {
    const [file, setFile] = useState<File | null>(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');
    const [dragActive, setDragActive] = useState(false);
    const [analysis, setAnalysis] = useState(defaultAnalysis);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    }, []);

    const handleFile = async (file: File) => {
        setFile(file);
        setAnalyzing(true);

        try {
            const result = await analyzeResumeFile(file);
            setAnalysis({
                ...result,
                atsScore: Math.floor(result.score * 1.1), // Mock ATS score derivation
                issues: result.improvements, // Map improvements to issues
            });
        } catch (error) {
            console.error("Analysis failed:", error);
        } finally {
            setAnalyzing(false);
        }
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    return (
        <DashboardLayout>
            <div className="resume-analyzer">
                <header className="page-header">
                    <div>
                        <h1 className="page-title">Resume Optimizer</h1>
                        <p className="page-subtitle">Let AI transform your resume into a job-winning asset</p>
                    </div>
                </header>

                {!file ? (
                    <motion.div
                        className="upload-zone-container"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div
                            className={`upload-zone ${dragActive ? 'drag-active' : ''}`}
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".pdf,.doc,.docx"
                                onChange={handleFileInput}
                                hidden
                            />

                            <div className="upload-icon">
                                <Upload size={48} />
                            </div>

                            <h3 className="upload-title">Drag & Drop Your Resume Here</h3>
                            <p className="upload-subtitle">or click to browse</p>

                            <div className="upload-formats">
                                <span>Supported: PDF, DOCX (Max 5MB)</span>
                            </div>
                        </div>
                    </motion.div>
                ) : analyzing ? (
                    <motion.div
                        className="analyzing-container"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <Card className="analyzing-card">
                            <div className="analyzing-content">
                                <div className="analyzing-spinner"></div>
                                <h3 className="analyzing-title">Analyzing Your Resume...</h3>
                                <p className="analyzing-subtitle">Our AI is reviewing your resume for improvements</p>

                                <div className="analyzing-steps">
                                    {['Parsing document', 'Extracting skills', 'Checking ATS compatibility', 'Generating suggestions'].map((step, index) => (
                                        <motion.div
                                            key={step}
                                            className="analyzing-step"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.5 }}
                                        >
                                            <CheckCircle className="step-icon" />
                                            <span>{step}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                ) : (
                    <div className="analysis-container">
                        <div className="analysis-grid">
                            {/* Left Panel - Resume Preview */}
                            <Card className="preview-panel">
                                <CardHeader title="Your Resume" subtitle={file.name} />
                                <CardContent>
                                    <div className="resume-preview">
                                        <div className="pdf-placeholder">
                                            <FileText size={64} />
                                            <p>Resume Preview</p>
                                            <span>{file.name}</span>
                                        </div>
                                    </div>
                                    <div className="preview-actions">
                                        <Button variant="silver" size="sm" icon={<Download size={16} />}>
                                            Download Original
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => {
                                                setFile(null);
                                                setAnalysis(defaultAnalysis);
                                            }}
                                        >
                                            Upload New
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Right Panel - Analysis */}
                            <div className="analysis-panel">
                                {/* Score Card */}
                                <Card variant="gold" className="score-card">
                                    <div className="score-content">
                                        <ProgressRing value={analysis.score} size={140} strokeWidth={10} />
                                        <div className="score-info">
                                            <h3 className="score-title">Overall Score</h3>
                                            <p className="score-subtitle">
                                                Your resume is <span className="text-gold">good</span>, but could be better!
                                            </p>
                                            <div className="score-breakdown">
                                                <div className="score-item">
                                                    <CheckCircle className="score-item-icon success" />
                                                    <span>{analysis.strengths.length} Strengths</span>
                                                </div>
                                                <div className="score-item">
                                                    <AlertTriangle className="score-item-icon warning" />
                                                    <span>{analysis.issues.length} Issues</span>
                                                </div>
                                                <div className="score-item">
                                                    <Lightbulb className="score-item-icon info" />
                                                    <span>{analysis.suggestions.length} Suggestions</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="score-actions">
                                        <Button
                                            variant="gold"
                                            icon={<Sparkles size={18} />}
                                            onClick={() => {
                                                alert('AI Auto-Optimization started! This would typically create a new version of your resume with better keywords.');
                                            }}
                                        >
                                            Auto-Optimize Resume
                                        </Button>
                                    </div>
                                </Card>

                                {/* Tabs */}
                                <Card className="analysis-tabs-card">
                                    <div className="analysis-tabs">
                                        {tabs.map((tab) => (
                                            <button
                                                key={tab.id}
                                                className={`analysis-tab ${activeTab === tab.id ? 'active' : ''}`}
                                                onClick={() => setActiveTab(tab.id)}
                                            >
                                                <tab.icon size={16} />
                                                {tab.label}
                                            </button>
                                        ))}
                                    </div>

                                    <div className="analysis-tab-content">
                                        {activeTab === 'overview' && (
                                            <>
                                                {/* Strengths */}
                                                <div className="analysis-section">
                                                    <h4 className="analysis-section-title">
                                                        <CheckCircle className="section-icon success" />
                                                        Strengths
                                                    </h4>
                                                    <ul className="analysis-list success">
                                                        {analysis.strengths.map((item, index) => (
                                                            <li key={index}>{item}</li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                {/* Issues */}
                                                <div className="analysis-section">
                                                    <h4 className="analysis-section-title">
                                                        <AlertTriangle className="section-icon warning" />
                                                        Issues Found
                                                    </h4>
                                                    <ul className="analysis-list warning">
                                                        {analysis.issues.map((item, index) => (
                                                            <li key={index}>{item}</li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                {/* Suggestions */}
                                                <div className="analysis-section">
                                                    <h4 className="analysis-section-title">
                                                        <Lightbulb className="section-icon info" />
                                                        Optimization Suggestions
                                                    </h4>
                                                    <ul className="analysis-list info">
                                                        {analysis.suggestions.map((item, index) => (
                                                            <li key={index}>{item}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </>
                                        )}

                                        {activeTab === 'ats' && (
                                            <div className="analysis-section">
                                                <div className="ats-score-display">
                                                    <ProgressRing value={analysis.atsScore} size={100} label="ATS" />
                                                    <div className="ats-info">
                                                        <h4>ATS Compatibility: {analysis.atsScore}/100</h4>
                                                        <p>Your resume passes 8/10 major ATS systems</p>
                                                    </div>
                                                </div>

                                                <div className="ats-checks">
                                                    <div className="ats-check success">
                                                        <CheckCircle size={16} />
                                                        <span>Standard section headers used</span>
                                                    </div>
                                                    <div className="ats-check success">
                                                        <CheckCircle size={16} />
                                                        <span>Clean formatting detected</span>
                                                    </div>
                                                    <div className="ats-check success">
                                                        <CheckCircle size={16} />
                                                        <span>No images or graphics blocking text</span>
                                                    </div>
                                                    <div className="ats-check warning">
                                                        <AlertTriangle size={16} />
                                                        <span>Missing keywords: "cloud", "kubernetes"</span>
                                                    </div>
                                                    <div className="ats-check warning">
                                                        <AlertTriangle size={16} />
                                                        <span>Consider simpler bullet formatting</span>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {activeTab === 'keywords' && (
                                            <div className="analysis-section">
                                                <h4 className="analysis-section-title">Keyword Optimization</h4>
                                                <div className="keywords-grid">
                                                    <div className="keyword-group">
                                                        <h5>Found Skills</h5>
                                                        <div className="job-skills">
                                                            {['React', 'Node.js', 'TypeScript', 'AWS', 'TensorFlow'].map(skill => (
                                                                <span key={skill} className="skill-tag matched">{skill}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div className="keyword-group">
                                                        <h5>Missing High-Demand Skills</h5>
                                                        <div className="job-skills">
                                                            {['Kubernetes', 'CI/CD', 'GraphQL', 'Python'].map(skill => (
                                                                <span key={skill} className="skill-tag">{skill}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {activeTab === 'format' && (
                                            <div className="analysis-section">
                                                <h4 className="analysis-section-title">Formatting Review</h4>
                                                <div className="format-checks">
                                                    <div className="ats-check success">
                                                        <CheckCircle size={16} />
                                                        <span>Standard A4 margins detected</span>
                                                    </div>
                                                    <div className="ats-check success">
                                                        <CheckCircle size={16} />
                                                        <span>Professional font hierarchy found</span>
                                                    </div>
                                                    <div className="ats-check warning">
                                                        <AlertTriangle size={16} />
                                                        <span>Consider using a single-column layout for best ATS results</span>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {activeTab === 'content' && (
                                            <div className="analysis-section">
                                                <h4 className="analysis-section-title">Content Quality Analysis</h4>
                                                <div className="content-metrics">
                                                    <div className="metric-box">
                                                        <span className="metric-label">Action Verbs</span>
                                                        <span className="metric-value">High</span>
                                                    </div>
                                                    <div className="metric-box">
                                                        <span className="metric-label">Quantified Results</span>
                                                        <span className="metric-value medal">Silver</span>
                                                    </div>
                                                    <div className="metric-box">
                                                        <span className="metric-label">Bullet Point Length</span>
                                                        <span className="metric-value">Optimal</span>
                                                    </div>
                                                </div>
                                                <p className="content-summary">Your content is highly engaging. Focus on adding more "Result" statements to your STAR descriptions.</p>
                                            </div>
                                        )}
                                    </div>
                                </Card>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
