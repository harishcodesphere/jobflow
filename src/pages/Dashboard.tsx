import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Briefcase,
    GraduationCap,
    TrendingUp,
    Target,
    Zap,
    Clock,
    CheckCircle,
    ArrowUpRight,
} from 'lucide-react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ProgressRing } from '../components/ui/ProgressRing';
import { DashboardLayout } from './DashboardLayout'; // Import Layout
import './Dashboard.css';

// Removed sidebarLinks as they are handled in DashboardLayout

const quickStats = [
    { label: 'Jobs Matched', value: 47, icon: Target, trend: '+12%', color: 'gold' },
    { label: 'Applied Today', value: 12, icon: Zap, trend: '+5', color: 'green' },
    { label: 'Interviews', value: 5, icon: GraduationCap, trend: 'Upcoming', color: 'blue' },
    { label: 'Profile Strength', value: 92, icon: TrendingUp, suffix: '%', color: 'purple' },
];

const recentActivity = [
    { type: 'applied', company: 'Google', role: 'ML Engineer', time: '2 hours ago' },
    { type: 'viewed', company: 'Amazon', role: 'Data Scientist', time: '4 hours ago' },
    { type: 'interview', company: 'Flipkart', role: 'AI Engineer', time: 'Tomorrow, 10 AM' },
    { type: 'applied', company: 'Microsoft', role: 'Software Engineer', time: 'Yesterday' },
];

const recommendedActions = [
    { title: 'Complete your profile', progress: 75, priority: 'high' },
    { title: 'Practice mock interview', progress: 0, priority: 'medium' },
    { title: 'Apply to 5 matched jobs', progress: 40, priority: 'high' },
    { title: 'Update resume keywords', progress: 100, priority: 'low' },
];

const recommendedJobs = [
    { company: 'Google', role: 'ML Engineer', match: 97, location: 'Bangalore', salary: '₹18-25 LPA', applyUrl: 'https://www.google.com/about/careers/applications/' },
    { company: 'Flipkart', role: 'AI Engineer', match: 94, location: 'Bangalore', salary: '₹15-22 LPA', applyUrl: 'https://www.naukri.com/flipkart-jobs' },
    { company: 'Amazon', role: 'Applied Scientist', match: 91, location: 'Hyderabad', salary: '₹20-28 LPA', applyUrl: 'https://www.amazon.jobs/en/search?company=amazon' },
];

export function Dashboard() {
    return (
        <DashboardLayout>
            {/* Welcome Section */}
            <motion.section
                className="welcome-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div className="welcome-text">
                    <h1 className="welcome-title">
                        Welcome back, <span className="text-gold-gradient">Harish</span>! 👋
                    </h1>
                    <p className="welcome-subtitle">
                        You have 3 new job matches and 2 interview invites. Let's make today count!
                    </p>
                    <div className="system-status-pills">
                        <span className="status-pill online">
                            <CheckCircle size={12} />
                            AI Services Active
                        </span>
                        <span className="status-pill version">
                            v1.2.0 - DeepMind AI
                        </span>
                        <span className="status-pill pwa">
                            PWA Desktop Ready
                        </span>
                    </div>
                </div>
                <div className="welcome-actions">
                    <Link to="/jobs">
                        <Button variant="gold" icon={<Briefcase size={18} />}>
                            Browse Jobs
                        </Button>
                    </Link>
                    <Link to="/interview">
                        <Button variant="silver" icon={<GraduationCap size={18} />}>
                            Practice Interview
                        </Button>
                    </Link>
                </div>
            </motion.section>

            {/* Quick Stats */}
            <section className="stats-section">
                {quickStats.map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card className="stat-card-dash">
                            <div className="stat-card-header">
                                <div className={`stat-card-icon ${stat.color}`}>
                                    <stat.icon size={20} />
                                </div>
                                <span className="stat-card-trend">{stat.trend}</span>
                            </div>
                            <div className="stat-card-value">
                                {stat.value}{stat.suffix}
                            </div>
                            <div className="stat-card-label">{stat.label}</div>
                        </Card>
                    </motion.div>
                ))}
            </section>

            {/* Main Grid */}
            <div className="dashboard-grid">
                {/* Left Column */}
                <div className="dashboard-col-main">
                    {/* Recommended Jobs */}
                    <Card>
                        <CardHeader
                            title="Recommended Jobs"
                            subtitle="Based on your profile"
                            icon={<Target size={20} />}
                            action={
                                <Link to="/jobs" className="see-all-link">
                                    See all <ArrowUpRight size={14} />
                                </Link>
                            }
                        />
                        <CardContent>
                            <div className="job-list">
                                {recommendedJobs.map((job) => (
                                    <div key={`${job.company}-${job.role}`} className="job-item">
                                        <div className="job-item-logo">
                                            {job.company.charAt(0)}
                                        </div>
                                        <div className="job-item-info">
                                            <div className="job-item-role">{job.role}</div>
                                            <div className="job-item-company">
                                                {job.company} • {job.location}
                                            </div>
                                        </div>
                                        <div className="job-item-match">
                                            <span className="match-value">{job.match}%</span>
                                            <span className="match-label">Match</span>
                                        </div>
                                        <Button
                                            variant="gold"
                                            size="sm"
                                            onClick={() => window.open(job.applyUrl, '_blank')}
                                        >
                                            {job.company === 'Google' ? 'Google Careers' :
                                                job.company === 'Flipkart' ? 'Naukri' :
                                                    job.company === 'Amazon' ? 'Amazon Jobs' : 'Apply'}
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Recent Activity */}
                    <Card>
                        <CardHeader
                            title="Recent Activity"
                            subtitle="Your job search history"
                            icon={<Clock size={20} />}
                        />
                        <CardContent>
                            <div className="activity-list">
                                {recentActivity.map((activity, index) => (
                                    <div key={index} className="activity-item">
                                        <div className={`activity-icon ${activity.type}`}>
                                            {activity.type === 'applied' && <CheckCircle size={16} />}
                                            {activity.type === 'viewed' && <Briefcase size={16} />}
                                            {activity.type === 'interview' && <GraduationCap size={16} />}
                                        </div>
                                        <div className="activity-info">
                                            <div className="activity-title">
                                                {activity.type === 'applied' && `Applied to ${activity.role}`}
                                                {activity.type === 'viewed' && `Viewed ${activity.role}`}
                                                {activity.type === 'interview' && `Interview for ${activity.role}`}
                                            </div>
                                            <div className="activity-company">{activity.company}</div>
                                        </div>
                                        <div className="activity-time">{activity.time}</div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column */}
                <div className="dashboard-col-side">
                    {/* Profile Strength */}
                    <Card variant="gold">
                        <CardHeader title="Profile Strength" />
                        <CardContent className="profile-strength-content">
                            <ProgressRing value={92} label="Complete" />
                            <p className="profile-strength-text">
                                Your profile is strong! Complete 2 more items to reach 100%.
                            </p>
                            <Link to="/settings">
                                <Button variant="silver" size="sm">Complete Profile</Button>
                            </Link>
                        </CardContent>
                    </Card>

                    {/* Recommended Actions */}
                    <Card>
                        <CardHeader
                            title="Action Items"
                            subtitle="Boost your success rate"
                            icon={<Zap size={20} />}
                        />
                        <CardContent>
                            <div className="actions-list">
                                {recommendedActions.map((action, index) => (
                                    <div key={index} className="action-item">
                                        <div className="action-checkbox">
                                            {action.progress === 100 ? (
                                                <CheckCircle className="action-complete" />
                                            ) : (
                                                <div
                                                    className="action-progress"
                                                    style={{
                                                        background: `conic-gradient(var(--gold) ${action.progress}%, var(--dark-gray) 0)`
                                                    }}
                                                />
                                            )}
                                        </div>
                                        <span className={`action-title ${action.progress === 100 ? 'complete' : ''}`}>
                                            {action.title}
                                        </span>
                                        <span className={`action-priority ${action.priority}`}>
                                            {action.priority}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Upcoming Interview */}
                    <Card className="interview-card">
                        <CardContent>
                            <div className="interview-badge">🎯 Upcoming</div>
                            <h3 className="interview-role">AI Engineer Interview</h3>
                            <p className="interview-company">Flipkart • Tomorrow, 10:00 AM</p>
                            <div className="interview-actions">
                                <Link to="/interview">
                                    <Button variant="gold" size="sm">Prepare Now</Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
