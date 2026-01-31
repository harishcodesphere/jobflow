import { motion } from 'framer-motion';
import {
    TrendingUp,
    Target,
    Calendar,
    BarChart3,
    PieChart,
    Activity,
} from 'lucide-react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { ProgressRing } from '../components/ui/ProgressRing';
import { DashboardLayout } from './DashboardLayout';
import './Analytics.css';

const weeklyStats = [
    { day: 'Mon', applications: 8, interviews: 1 },
    { day: 'Tue', applications: 12, interviews: 2 },
    { day: 'Wed', applications: 6, interviews: 0 },
    { day: 'Thu', applications: 15, interviews: 1 },
    { day: 'Fri', applications: 10, interviews: 2 },
    { day: 'Sat', applications: 4, interviews: 0 },
    { day: 'Sun', applications: 2, interviews: 0 },
];

const skills = [
    { name: 'Python', score: 95 },
    { name: 'Machine Learning', score: 88 },
    { name: 'Data Analysis', score: 82 },
    { name: 'Communication', score: 75 },
    { name: 'System Design', score: 70 },
];

export function Analytics() {
    const maxApps = Math.max(...weeklyStats.map(s => s.applications));

    return (
        <DashboardLayout>
            <div className="analytics">
                <header className="page-header">
                    <div>
                        <h1 className="page-title">Analytics Dashboard</h1>
                        <p className="page-subtitle">Track your job search progress</p>
                    </div>
                </header>

                {/* Overview Stats */}
                <div className="analytics-overview">
                    <Card className="overview-card">
                        <div className="overview-icon">
                            <TrendingUp size={24} />
                        </div>
                        <div className="overview-info">
                            <span className="overview-value">57</span>
                            <span className="overview-label">Total Applications</span>
                        </div>
                        <span className="overview-trend positive">+23% this week</span>
                    </Card>

                    <Card className="overview-card">
                        <div className="overview-icon">
                            <Target size={24} />
                        </div>
                        <div className="overview-info">
                            <span className="overview-value">89%</span>
                            <span className="overview-label">Avg Match Score</span>
                        </div>
                        <span className="overview-trend positive">+5% vs last month</span>
                    </Card>

                    <Card className="overview-card">
                        <div className="overview-icon">
                            <Calendar size={24} />
                        </div>
                        <div className="overview-info">
                            <span className="overview-value">6</span>
                            <span className="overview-label">Interviews Scheduled</span>
                        </div>
                        <span className="overview-trend positive">+2 this week</span>
                    </Card>

                    <Card className="overview-card">
                        <div className="overview-icon">
                            <Activity size={24} />
                        </div>
                        <div className="overview-info">
                            <span className="overview-value">23%</span>
                            <span className="overview-label">Response Rate</span>
                        </div>
                        <span className="overview-trend positive">+8% vs average</span>
                    </Card>
                </div>

                {/* Charts Grid */}
                <div className="analytics-grid">
                    {/* Weekly Activity */}
                    <Card>
                        <CardHeader
                            title="Weekly Application Activity"
                            icon={<BarChart3 size={20} />}
                        />
                        <CardContent>
                            <div className="chart-container">
                                <div className="bar-chart">
                                    {weeklyStats.map((stat, index) => (
                                        <motion.div
                                            key={stat.day}
                                            className="bar-item"
                                            initial={{ height: 0 }}
                                            animate={{ height: '100%' }}
                                            transition={{ delay: index * 0.1 }}
                                        >
                                            <div
                                                className="bar"
                                                style={{ height: `${(stat.applications / maxApps) * 100}%` }}
                                            >
                                                <span className="bar-value">{stat.applications}</span>
                                            </div>
                                            <span className="bar-label">{stat.day}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Skill Radar */}
                    <Card>
                        <CardHeader
                            title="Skill Assessment"
                            icon={<PieChart size={20} />}
                        />
                        <CardContent>
                            <div className="skills-chart">
                                {skills.map((skill, index) => (
                                    <motion.div
                                        key={skill.name}
                                        className="skill-bar-item"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <div className="skill-info">
                                            <span className="skill-name">{skill.name}</span>
                                            <span className="skill-score">{skill.score}%</span>
                                        </div>
                                        <div className="skill-bar-bg">
                                            <motion.div
                                                className="skill-bar-fill"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${skill.score}%` }}
                                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                            />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Success Metrics */}
                    <Card variant="gold">
                        <CardHeader title="Success Metrics" />
                        <CardContent>
                            <div className="metrics-grid">
                                <div className="metric-item">
                                    <ProgressRing value={68} size={80} label="Applied" />
                                    <span>To Interview</span>
                                </div>
                                <div className="metric-item">
                                    <ProgressRing value={45} size={80} label="Offers" />
                                    <span>Interview to Offer</span>
                                </div>
                                <div className="metric-item">
                                    <ProgressRing value={92} size={80} label="ATS" />
                                    <span>ATS Pass Rate</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
