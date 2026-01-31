import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Search,
    MapPin,
    Briefcase,
    DollarSign,
    Clock,
    Heart,
    Filter,
    ChevronDown,
    CheckCircle,
    TrendingUp,
    Users,
    Zap,
} from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ProgressRing } from '../components/ui/ProgressRing';
import { DashboardLayout } from './DashboardLayout';
import './JobMarketplace.css';

// Mock job data
const jobs = [
    {
        id: 1,
        company: 'Google',
        logo: 'G',
        role: 'ML Engineer',
        location: 'Bangalore',
        type: 'Hybrid',
        salary: '₹18-25 LPA',
        match: 97,
        skills: ['Python', 'TensorFlow', 'Computer Vision'],
        posted: '2 days ago',
        applicants: 500,
        responseRate: 87,
        applyUrl: 'https://www.google.com/about/careers/applications/',
        platform: 'Google Careers'
    },
    {
        id: 2,
        company: 'Flipkart',
        logo: 'F',
        role: 'AI Engineer',
        location: 'Bangalore',
        type: 'On-site',
        salary: '₹15-22 LPA',
        match: 94,
        skills: ['Python', 'PyTorch', 'NLP'],
        posted: '5 hours ago',
        applicants: 200,
        responseRate: 92,
        applyUrl: 'https://www.naukri.com/flipkart-jobs',
        platform: 'Naukri'
    },
    {
        id: 3,
        company: 'Amazon',
        logo: 'A',
        role: 'Applied Scientist',
        location: 'Hyderabad',
        type: 'Hybrid',
        salary: '₹20-28 LPA',
        match: 91,
        skills: ['ML', 'Deep Learning', 'AWS'],
        posted: '1 day ago',
        applicants: 350,
        responseRate: 78,
        applyUrl: 'https://www.amazon.jobs/en/search?company=amazon',
        platform: 'Amazon Jobs'
    },
    {
        id: 4,
        company: 'Microsoft',
        logo: 'M',
        role: 'Data Scientist',
        location: 'Bangalore',
        type: 'Remote',
        salary: '₹16-24 LPA',
        match: 88,
        skills: ['Python', 'Azure ML', 'Statistics'],
        posted: '3 days ago',
        applicants: 420,
        responseRate: 75,
        applyUrl: 'https://www.linkedin.com/jobs/microsoft-jobs/',
        platform: 'LinkedIn'
    },
    {
        id: 5,
        company: 'Meta',
        logo: 'M',
        role: 'Research Scientist',
        location: 'Gurgaon',
        type: 'On-site',
        salary: '₹25-35 LPA',
        match: 85,
        skills: ['PyTorch', 'Computer Vision', 'Research'],
        posted: '1 week ago',
        applicants: 280,
        responseRate: 65,
        applyUrl: 'https://www.indeed.com/q-Meta-jobs.html',
        platform: 'Indeed'
    },
];

export function JobMarketplace() {
    const [selectedJob, setSelectedJob] = useState(jobs[0]);
    const [savedJobs, setSavedJobs] = useState<number[]>([]);
    const [searchQuery, setSearchQuery] = useState('');

    const toggleSave = (jobId: number) => {
        setSavedJobs(prev =>
            prev.includes(jobId)
                ? prev.filter(id => id !== jobId)
                : [...prev, jobId]
        );
    };

    return (
        <DashboardLayout>
            <div className="job-marketplace">
                {/* Header */}
                <header className="page-header">
                    <div>
                        <h1 className="page-title">Job Marketplace</h1>
                        <p className="page-subtitle">Showing {jobs.length} jobs matching your profile</p>
                    </div>
                    <div className="header-actions">
                        <Button variant="silver" icon={<Filter size={18} />}>
                            Filters
                        </Button>
                    </div>
                </header>

                {/* Search Bar */}
                <div className="job-search-bar">
                    <div className="search-input-wrapper">
                        <Search className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search jobs, companies, skills..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="search-input"
                        />
                    </div>
                    <div className="search-filters">
                        <button className="filter-chip">
                            <MapPin size={14} />
                            Location
                            <ChevronDown size={14} />
                        </button>
                        <button className="filter-chip">
                            <DollarSign size={14} />
                            Salary
                            <ChevronDown size={14} />
                        </button>
                        <button className="filter-chip">
                            <Briefcase size={14} />
                            Experience
                            <ChevronDown size={14} />
                        </button>
                        <button className="filter-chip">
                            <Clock size={14} />
                            Posted
                            <ChevronDown size={14} />
                        </button>
                    </div>
                </div>

                {/* Main Content */}
                <div className="job-grid">
                    {/* Job Listings */}
                    <div className="job-list">
                        {jobs.map((job, index) => (
                            <motion.div
                                key={job.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Card
                                    className={`job-card ${selectedJob.id === job.id ? 'selected' : ''}`}
                                    onClick={() => setSelectedJob(job)}
                                >
                                    <CardContent className="job-card-content">
                                        <div className="job-card-header">
                                            <div className="job-match-badge">
                                                🔥 {job.match}% Match
                                            </div>
                                            <button
                                                className={`job-save-btn ${savedJobs.includes(job.id) ? 'saved' : ''}`}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    toggleSave(job.id);
                                                }}
                                            >
                                                <Heart fill={savedJobs.includes(job.id) ? 'var(--gold)' : 'none'} />
                                            </button>
                                        </div>

                                        <div className="job-card-main">
                                            <div className="job-company-logo">{job.logo}</div>
                                            <div className="job-info">
                                                <h3 className="job-title">{job.role}</h3>
                                                <p className="job-company">{job.company} • {job.location}</p>
                                            </div>
                                        </div>

                                        <div className="job-meta">
                                            <span className="job-meta-item">
                                                <DollarSign size={14} />
                                                {job.salary}
                                            </span>
                                            <span className="job-meta-item">
                                                <Briefcase size={14} />
                                                {job.type}
                                            </span>
                                            <span className="job-meta-item">
                                                <Clock size={14} />
                                                {job.posted}
                                            </span>
                                        </div>

                                        <div className="job-skills">
                                            {job.skills.map(skill => (
                                                <span key={skill} className="skill-tag">{skill}</span>
                                            ))}
                                        </div>

                                        <div className="job-stats">
                                            <span>
                                                <Users size={14} />
                                                {job.applicants}+ applicants
                                            </span>
                                            <span className="platform-badge">
                                                Apply via <strong>{job.platform}</strong>
                                            </span>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    {/* Job Preview Panel */}
                    <div className="job-preview">
                        <Card className="job-preview-card">
                            <CardContent>
                                <div className="preview-header">
                                    <div className="preview-company-logo">{selectedJob.logo}</div>
                                    <div>
                                        <h2 className="preview-title">{selectedJob.role}</h2>
                                        <p className="preview-company">{selectedJob.company} • {selectedJob.location}</p>
                                    </div>
                                </div>

                                <div className="preview-match">
                                    <ProgressRing value={selectedJob.match} size={80} />
                                    <div className="match-details">
                                        <h4>Match Score: {selectedJob.match}%</h4>
                                        <p>You're a great fit for this role!</p>
                                    </div>
                                </div>

                                <div className="preview-actions">
                                    <Button
                                        variant="gold"
                                        icon={<Zap size={18} />}
                                        onClick={() => window.open(selectedJob.applyUrl, '_blank')}
                                    >
                                        Apply on {selectedJob.platform}
                                    </Button>
                                    <Button
                                        variant="silver"
                                        onClick={() => window.open(selectedJob.applyUrl, '_blank')}
                                    >
                                        View Details
                                    </Button>
                                </div>

                                <div className="preview-section">
                                    <h4>Why You're a Match</h4>
                                    <ul className="match-reasons">
                                        <li>
                                            <CheckCircle size={16} />
                                            9/10 required skills matched
                                        </li>
                                        <li>
                                            <CheckCircle size={16} />
                                            Your projects align with role
                                        </li>
                                        <li>
                                            <CheckCircle size={16} />
                                            Education requirement met
                                        </li>
                                        <li>
                                            <TrendingUp size={16} />
                                            You rank in Top 15%
                                        </li>
                                    </ul>
                                </div>

                                <div className="preview-section">
                                    <h4>Required Skills</h4>
                                    <div className="preview-skills">
                                        {selectedJob.skills.map(skill => (
                                            <span key={skill} className="skill-tag matched">{skill} ✓</span>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
