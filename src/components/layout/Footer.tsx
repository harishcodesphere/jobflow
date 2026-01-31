import { Link } from 'react-router-dom';
import { Sparkles, Twitter, Linkedin, Github, Instagram } from 'lucide-react';
import './Footer.css';

const footerLinks = {
    product: [
        { label: 'Features', href: '/features' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Resume Analyzer', href: '/resume' },
        { label: 'Mock Interviews', href: '/interview' },
    ],
    company: [
        { label: 'About Us', href: '/about' },
        { label: 'Careers', href: '/careers' },
        { label: 'Blog', href: '/blog' },
        { label: 'Contact', href: '/contact' },
    ],
    resources: [
        { label: 'Help Center', href: '/help' },
        { label: 'Documentation', href: '/docs' },
        { label: 'API', href: '/api' },
        { label: 'Status', href: '/status' },
    ],
    legal: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Cookie Policy', href: '/cookies' },
    ],
};

const socialLinks = [
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
];

export function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-main">
                    {/* Brand */}
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo">
                            <Sparkles className="footer-logo-icon" />
                            <span className="footer-logo-text">Jobco</span>
                        </Link>
                        <p className="footer-description">
                            AI-powered job search automation. Find, apply, and prepare for your dream job with intelligent assistance.
                        </p>
                        <div className="footer-social">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="footer-social-link"
                                    aria-label={social.label}
                                >
                                    <social.icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div className="footer-links">
                        <div className="footer-links-column">
                            <h4 className="footer-links-title">Product</h4>
                            {footerLinks.product.map((link) => (
                                <Link key={link.href} to={link.href} className="footer-link">
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        <div className="footer-links-column">
                            <h4 className="footer-links-title">Company</h4>
                            {footerLinks.company.map((link) => (
                                <Link key={link.href} to={link.href} className="footer-link">
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        <div className="footer-links-column">
                            <h4 className="footer-links-title">Resources</h4>
                            {footerLinks.resources.map((link) => (
                                <Link key={link.href} to={link.href} className="footer-link">
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        <div className="footer-links-column">
                            <h4 className="footer-links-title">Legal</h4>
                            {footerLinks.legal.map((link) => (
                                <Link key={link.href} to={link.href} className="footer-link">
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {new Date().getFullYear()} Jobco. All rights reserved.
                    </p>
                    <p className="footer-made">
                        Made with <span className="text-gold">♥</span> in India
                    </p>
                </div>
            </div>
        </footer>
    );
}
