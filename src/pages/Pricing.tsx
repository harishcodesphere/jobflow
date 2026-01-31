import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, Sparkles, Zap, Crown } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { ParticleBackground } from '../components/layout/ParticleBackground';
import './Pricing.css';

const plans = [
    {
        name: 'Free',
        description: 'Get started with basic features',
        price: '₹0',
        period: '/month',
        icon: Sparkles,
        features: [
            '5 resume analyses/month',
            '10 job applications',
            'Basic job matching',
            'Community support',
        ],
        cta: 'Get Started',
        popular: false,
    },
    {
        name: 'Pro',
        description: 'Perfect for active job seekers',
        price: '₹499',
        period: '/month',
        icon: Zap,
        features: [
            'Unlimited resume analyses',
            'Unlimited applications',
            'AI Cover letter generator',
            '50 mock interviews/month',
            'Priority support',
            'Advanced analytics',
        ],
        cta: 'Start Free Trial',
        popular: true,
    },
    {
        name: 'Enterprise',
        description: 'For teams and organizations',
        price: '₹1,999',
        period: '/month',
        icon: Crown,
        features: [
            'Everything in Pro',
            'Team collaboration',
            'API access',
            'Custom integrations',
            'Dedicated account manager',
            'SSO & advanced security',
        ],
        cta: 'Contact Sales',
        popular: false,
    },
];

export function Pricing() {
    return (
        <div className="pricing-page">
            <ParticleBackground />
            <Navbar />

            <section className="pricing-hero">
                <motion.div
                    className="pricing-hero-content"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="pricing-title">
                        Simple, <span className="text-gold-gradient">Transparent</span> Pricing
                    </h1>
                    <p className="pricing-subtitle">
                        Choose the plan that fits your job search needs
                    </p>
                </motion.div>
            </section>

            <section className="pricing-plans">
                <div className="plans-container">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card
                                className={`pricing-card ${plan.popular ? 'popular' : ''}`}
                                variant={plan.popular ? 'gold' : 'default'}
                            >
                                {plan.popular && (
                                    <div className="popular-badge">Most Popular</div>
                                )}

                                <div className="plan-icon">
                                    <plan.icon size={28} />
                                </div>

                                <h3 className="plan-name">{plan.name}</h3>
                                <p className="plan-description">{plan.description}</p>

                                <div className="plan-price">
                                    <span className="price-value">{plan.price}</span>
                                    <span className="price-period">{plan.period}</span>
                                </div>

                                <ul className="plan-features">
                                    {plan.features.map((feature) => (
                                        <li key={feature}>
                                            <Check size={16} />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <Link to="/signup">
                                    <Button
                                        variant={plan.popular ? 'gold' : 'silver'}
                                        className="plan-cta"
                                    >
                                        {plan.cta}
                                    </Button>
                                </Link>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </section>

            <section className="pricing-faq">
                <div className="faq-container">
                    <h2 className="faq-title">Frequently Asked Questions</h2>

                    <div className="faq-grid">
                        <div className="faq-item">
                            <h4>Can I cancel anytime?</h4>
                            <p>Yes, you can cancel your subscription at any time. No questions asked.</p>
                        </div>
                        <div className="faq-item">
                            <h4>Is there a free trial?</h4>
                            <p>Pro plan comes with a 7-day free trial. Cancel before it ends to avoid charges.</p>
                        </div>
                        <div className="faq-item">
                            <h4>What payment methods do you accept?</h4>
                            <p>We accept all major credit cards, UPI, net banking, and digital wallets.</p>
                        </div>
                        <div className="faq-item">
                            <h4>Do you offer student discounts?</h4>
                            <p>Yes! Students get 50% off Pro plans. Contact us with a valid .edu email.</p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
