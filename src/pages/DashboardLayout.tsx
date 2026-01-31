import type { ReactNode } from 'react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    FileText,
    Briefcase,
    FolderKanban,
    MessageSquare,
    GraduationCap,
    BarChart3,
    Settings,
    ChevronLeft,
    ChevronRight,
    Bell,
    Search,
    LogOut,
    User,
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import './DashboardLayout.css';

const sidebarLinks = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
    { icon: FileText, label: 'Resume', href: '/resume' },
    { icon: Briefcase, label: 'Jobs', href: '/jobs' },
    { icon: FolderKanban, label: 'Applications', href: '/applications' },
    { icon: GraduationCap, label: 'Interviews', href: '/interview' },
    { icon: MessageSquare, label: 'AI Chat', href: '/chat' },
    { icon: BarChart3, label: 'Analytics', href: '/analytics' },
    { icon: Settings, label: 'Settings', href: '/settings' },
];

interface DashboardLayoutProps {
    children: ReactNode;
}

import { PremiumBackground } from '../components/ui/PremiumBackground';

export function DashboardLayout({ children }: DashboardLayoutProps) {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const { logout, user } = useAuthStore();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        window.location.href = '/';
    };

    return (
        <div className="dashboard-layout">
            <PremiumBackground />
            {/* Sidebar */}
            <aside className={`dashboard-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
                <div className="sidebar-header">
                    <Link to="/" className="sidebar-logo">
                        <img src="/pwa-192x192.png" alt="Logo" className="sidebar-logo-img" />
                        {!sidebarCollapsed && (
                            <>
                                <span className="sidebar-logo-text">JobFlow</span>
                                <span className="sidebar-logo-ai">AI</span>
                            </>
                        )}
                    </Link>
                </div>

                <nav className="sidebar-nav">
                    {sidebarLinks.map((link) => (
                        <Link
                            key={link.href}
                            to={link.href}
                            className={`sidebar-link ${location.pathname === link.href ? 'active' : ''}`}
                        >
                            <link.icon className="sidebar-link-icon" />
                            {!sidebarCollapsed && <span>{link.label}</span>}
                        </Link>
                    ))}
                </nav>

                <button
                    className="sidebar-toggle"
                    onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                >
                    {sidebarCollapsed ? <ChevronRight /> : <ChevronLeft />}
                </button>
            </aside>

            {/* Main Content */}
            <main className="dashboard-main">
                {/* Top Bar */}
                <header className="dashboard-topbar">
                    <div className="topbar-search">
                        <Search className="topbar-search-icon" />
                        <input
                            type="text"
                            placeholder="Search jobs, companies..."
                            className="topbar-search-input"
                        />
                    </div>
                    <div className="topbar-actions">
                        <button className="topbar-notification">
                            <Bell />
                            <span className="notification-badge">3</span>
                        </button>
                        <div className="topbar-profile" onClick={() => setShowProfileMenu(!showProfileMenu)}>
                            <div className="profile-avatar">{user?.name?.[0] || 'H'}</div>
                            <span className="profile-name">{user?.name || 'Harish'}</span>

                            {showProfileMenu && (
                                <motion.div
                                    className="profile-dropdown"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    onClick={(e: React.MouseEvent) => e.stopPropagation()}
                                >
                                    <div className="dropdown-user-info">
                                        <p className="dropdown-name">{user?.name || 'Harish'}</p>
                                        <p className="dropdown-email">{user?.email || 'harish@example.com'}</p>
                                    </div>
                                    <div className="dropdown-divider" />
                                    <button className="dropdown-item">
                                        <User size={16} />
                                        Profile Settings
                                    </button>
                                    <button className="dropdown-item logout" onClick={handleLogout}>
                                        <LogOut size={16} />
                                        Sign Out
                                    </button>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="dashboard-content">
                    {children}
                </div>
            </main>
        </div>
    );
}
