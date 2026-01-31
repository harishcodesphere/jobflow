import { useState } from 'react';
import {
    User,
    Bell,
    Shield,
    CreditCard,
    Key,
    Globe,
    Save,
} from 'lucide-react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { DashboardLayout } from './DashboardLayout';
import './Settings.css';

const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'api', label: 'API Keys', icon: Key },
];

export function Settings() {
    const [activeTab, setActiveTab] = useState('profile');
    const [formData, setFormData] = useState({
        name: 'Harish',
        email: 'harish@example.com',
        phone: '+91 98765 43210',
        location: 'Bangalore, India',
        jobTitle: 'ML Engineer',
        experience: '3',
        theme: 'dark',
        emailNotifs: true,
        pushNotifs: true,
        weeklyDigest: true,
    });

    return (
        <DashboardLayout>
            <div className="settings">
                <header className="page-header">
                    <div>
                        <h1 className="page-title">Settings</h1>
                        <p className="page-subtitle">Manage your account preferences</p>
                    </div>
                </header>

                <div className="settings-layout">
                    {/* Sidebar */}
                    <aside className="settings-sidebar">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                <tab.icon size={18} />
                                {tab.label}
                            </button>
                        ))}
                    </aside>

                    {/* Content */}
                    <div className="settings-content">
                        {activeTab === 'profile' && (
                            <Card>
                                <CardHeader title="Profile Settings" subtitle="Update your personal information" />
                                <CardContent>
                                    <form className="settings-form">
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Full Name</label>
                                                <input
                                                    type="text"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Email</label>
                                                <input
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                />
                                            </div>
                                        </div>

                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Phone</label>
                                                <input
                                                    type="tel"
                                                    value={formData.phone}
                                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Location</label>
                                                <input
                                                    type="text"
                                                    value={formData.location}
                                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                                />
                                            </div>
                                        </div>

                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Target Job Title</label>
                                                <input
                                                    type="text"
                                                    value={formData.jobTitle}
                                                    onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Years of Experience</label>
                                                <select
                                                    value={formData.experience}
                                                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                                                >
                                                    <option value="0">0-1 years</option>
                                                    <option value="2">2-3 years</option>
                                                    <option value="3">3-5 years</option>
                                                    <option value="5">5-10 years</option>
                                                    <option value="10">10+ years</option>
                                                </select>
                                            </div>
                                        </div>

                                        <Button variant="gold" icon={<Save size={18} />}>
                                            Save Changes
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>
                        )}

                        {activeTab === 'notifications' && (
                            <Card>
                                <CardHeader title="Notification Preferences" />
                                <CardContent>
                                    <div className="toggle-list">
                                        <div className="toggle-item">
                                            <div>
                                                <span className="toggle-label">Email Notifications</span>
                                                <span className="toggle-desc">Receive updates via email</span>
                                            </div>
                                            <label className="toggle-switch">
                                                <input
                                                    type="checkbox"
                                                    checked={formData.emailNotifs}
                                                    onChange={(e) => setFormData({ ...formData, emailNotifs: e.target.checked })}
                                                />
                                                <span className="toggle-slider" />
                                            </label>
                                        </div>

                                        <div className="toggle-item">
                                            <div>
                                                <span className="toggle-label">Push Notifications</span>
                                                <span className="toggle-desc">Browser push notifications</span>
                                            </div>
                                            <label className="toggle-switch">
                                                <input
                                                    type="checkbox"
                                                    checked={formData.pushNotifs}
                                                    onChange={(e) => setFormData({ ...formData, pushNotifs: e.target.checked })}
                                                />
                                                <span className="toggle-slider" />
                                            </label>
                                        </div>

                                        <div className="toggle-item">
                                            <div>
                                                <span className="toggle-label">Weekly Digest</span>
                                                <span className="toggle-desc">Weekly summary of your activity</span>
                                            </div>
                                            <label className="toggle-switch">
                                                <input
                                                    type="checkbox"
                                                    checked={formData.weeklyDigest}
                                                    onChange={(e) => setFormData({ ...formData, weeklyDigest: e.target.checked })}
                                                />
                                                <span className="toggle-slider" />
                                            </label>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {activeTab === 'privacy' && (
                            <Card>
                                <CardHeader title="Privacy Settings" />
                                <CardContent>
                                    <div className="toggle-list">
                                        <div className="toggle-item">
                                            <div>
                                                <span className="toggle-label">Profile Visibility</span>
                                                <span className="toggle-desc">Make your profile visible to recruiters</span>
                                            </div>
                                            <label className="toggle-switch">
                                                <input type="checkbox" defaultChecked />
                                                <span className="toggle-slider" />
                                            </label>
                                        </div>

                                        <div className="toggle-item">
                                            <div>
                                                <span className="toggle-label">Data Analytics</span>
                                                <span className="toggle-desc">Help improve our AI with anonymized data</span>
                                            </div>
                                            <label className="toggle-switch">
                                                <input type="checkbox" defaultChecked />
                                                <span className="toggle-slider" />
                                            </label>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {(activeTab === 'billing' || activeTab === 'api') && (
                            <Card>
                                <CardHeader title={activeTab === 'billing' ? 'Billing & Subscription' : 'API Keys'} />
                                <CardContent>
                                    <div className="coming-soon-settings">
                                        <Globe size={48} />
                                        <h3>Coming Soon</h3>
                                        <p>This feature is currently in development.</p>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
