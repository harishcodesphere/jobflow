import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    FolderKanban,
    List,
    Calendar,
    ChevronRight,
    Plus,
    CheckCircle,
    Clock,
    GraduationCap,
    FileText,
    XCircle,
} from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { DashboardLayout } from './DashboardLayout';
import './Applications.css';

// Mock applications data
const applications = {
    applied: [
        { id: 1, company: 'Google', role: 'ML Engineer', date: 'Jan 28', logo: 'G' },
        { id: 2, company: 'Amazon', role: 'Data Scientist', date: 'Jan 27', logo: 'A' },
        { id: 3, company: 'Netflix', role: 'AI Engineer', date: 'Jan 26', logo: 'N' },
    ],
    screening: [
        { id: 4, company: 'Flipkart', role: 'AI Engineer', date: 'Jan 25', logo: 'F' },
        { id: 5, company: 'Uber', role: 'ML Engineer', date: 'Jan 24', logo: 'U' },
    ],
    interview: [
        { id: 6, company: 'Microsoft', role: 'Software Engineer', date: 'Feb 2', logo: 'M' },
        { id: 7, company: 'Meta', role: 'Research Scientist', date: 'Feb 5', logo: 'M' },
    ],
    offer: [
        { id: 8, company: 'Swiggy', role: 'Data Scientist', date: 'Jan 30', logo: 'S' },
    ],
    rejected: [
        { id: 9, company: 'Adobe', role: 'ML Engineer', date: 'Jan 20', logo: 'A' },
        { id: 10, company: 'Salesforce', role: 'Data Analyst', date: 'Jan 18', logo: 'S' },
    ],
};

const stages = [
    { id: 'applied', label: 'Applied', icon: FileText, color: 'silver' },
    { id: 'screening', label: 'Screening', icon: Clock, color: 'blue' },
    { id: 'interview', label: 'Interview', icon: GraduationCap, color: 'gold' },
    { id: 'offer', label: 'Offer', icon: CheckCircle, color: 'green' },
    { id: 'rejected', label: 'Rejected', icon: XCircle, color: 'red' },
];

type ViewType = 'kanban' | 'list' | 'timeline';

export function Applications() {
    const [view, setView] = useState<ViewType>('kanban');
    const [_selectedApp, setSelectedApp] = useState<typeof applications.applied[0] | null>(null);

    const totalApps = Object.values(applications).flat().length;

    return (
        <DashboardLayout>
            <div className="applications-page">
                {/* Header */}
                <header className="page-header">
                    <div>
                        <h1 className="page-title">Applications Tracker</h1>
                        <p className="page-subtitle">{totalApps} total applications</p>
                    </div>
                    <div className="header-actions">
                        <div className="view-toggle">
                            <button
                                className={`view-btn ${view === 'kanban' ? 'active' : ''}`}
                                onClick={() => setView('kanban')}
                            >
                                <FolderKanban size={18} />
                            </button>
                            <button
                                className={`view-btn ${view === 'list' ? 'active' : ''}`}
                                onClick={() => setView('list')}
                            >
                                <List size={18} />
                            </button>
                            <button
                                className={`view-btn ${view === 'timeline' ? 'active' : ''}`}
                                onClick={() => setView('timeline')}
                            >
                                <Calendar size={18} />
                            </button>
                        </div>
                        <Button
                            variant="gold"
                            icon={<Plus size={18} />}
                            onClick={() => alert('New Application added! In the full version, you would select a job or enter details manually.')}
                        >
                            Add Application
                        </Button>
                    </div>
                </header>

                {/* Stats */}
                <div className="app-stats">
                    {stages.slice(0, 4).map((stage) => (
                        <div key={stage.id} className={`app-stat ${stage.color}`}>
                            <stage.icon size={20} />
                            <div className="app-stat-info">
                                <span className="app-stat-value">
                                    {applications[stage.id as keyof typeof applications].length}
                                </span>
                                <span className="app-stat-label">{stage.label}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Kanban Board */}
                {view === 'kanban' && (
                    <div className="kanban-board">
                        {stages.map((stage) => (
                            <div key={stage.id} className="kanban-column">
                                <div className={`kanban-header ${stage.color}`}>
                                    <stage.icon size={16} />
                                    <span>{stage.label}</span>
                                    <span className="kanban-count">
                                        {applications[stage.id as keyof typeof applications].length}
                                    </span>
                                </div>
                                <div className="kanban-cards">
                                    {applications[stage.id as keyof typeof applications].map((app, index) => (
                                        <motion.div
                                            key={app.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                        >
                                            <Card
                                                className="kanban-card"
                                                onClick={() => setSelectedApp(app)}
                                            >
                                                <CardContent className="kanban-card-content">
                                                    <div className="kanban-card-logo">{app.logo}</div>
                                                    <div className="kanban-card-info">
                                                        <div className="kanban-card-role">{app.role}</div>
                                                        <div className="kanban-card-company">{app.company}</div>
                                                    </div>
                                                    <div className="kanban-card-date">{app.date}</div>
                                                    <ChevronRight className="kanban-card-arrow" />
                                                </CardContent>
                                            </Card>
                                        </motion.div>
                                    ))}
                                    {applications[stage.id as keyof typeof applications].length === 0 && (
                                        <div className="kanban-empty">No applications</div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* List View */}
                {view === 'list' && (
                    <Card className="list-view">
                        <CardContent>
                            <table className="applications-table">
                                <thead>
                                    <tr>
                                        <th>Company</th>
                                        <th>Role</th>
                                        <th>Status</th>
                                        <th>Date</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {Object.entries(applications).flatMap(([status, apps]) =>
                                        apps.map((app) => (
                                            <tr key={app.id}>
                                                <td>
                                                    <div className="table-company">
                                                        <span className="table-logo">{app.logo}</span>
                                                        {app.company}
                                                    </div>
                                                </td>
                                                <td>{app.role}</td>
                                                <td>
                                                    <span className={`status-badge ${status}`}>
                                                        {status.charAt(0).toUpperCase() + status.slice(1)}
                                                    </span>
                                                </td>
                                                <td>{app.date}</td>
                                                <td>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() => alert(`Viewing details for ${app.role} at ${app.company}`)}
                                                    >
                                                        View
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </CardContent>
                    </Card>
                )}

                {/* Timeline View */}
                {view === 'timeline' && (
                    <div className="timeline-view">
                        <div className="timeline">
                            {Object.entries(applications)
                                .flatMap(([status, apps]) => apps.map(app => ({ ...app, status })))
                                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                                .map((app, index) => (
                                    <motion.div
                                        key={app.id}
                                        className="timeline-item"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <div className={`timeline-dot ${app.status}`} />
                                        <Card className="timeline-card">
                                            <CardContent className="timeline-card-content">
                                                <div className="timeline-card-logo">{app.logo}</div>
                                                <div className="timeline-card-info">
                                                    <div className="timeline-card-role">{app.role}</div>
                                                    <div className="timeline-card-company">{app.company}</div>
                                                </div>
                                                <span className={`status-badge ${app.status}`}>
                                                    {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                                                </span>
                                                <div className="timeline-card-date">{app.date}</div>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                ))}
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
