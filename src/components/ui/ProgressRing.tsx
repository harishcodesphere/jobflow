import { useEffect, useState } from 'react';
import './ProgressRing.css';

interface ProgressRingProps {
    value: number;
    max?: number;
    size?: number;
    strokeWidth?: number;
    showValue?: boolean;
    label?: string;
    animate?: boolean;
}

export function ProgressRing({
    value,
    max = 100,
    size = 120,
    strokeWidth = 8,
    showValue = true,
    label,
    animate = true,
}: ProgressRingProps) {
    const [animatedValue, setAnimatedValue] = useState(animate ? 0 : value);
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const percentage = (animatedValue / max) * 100;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    useEffect(() => {
        if (animate) {
            const timer = setTimeout(() => setAnimatedValue(value), 100);
            return () => clearTimeout(timer);
        }
    }, [value, animate]);

    return (
        <div className="progress-ring-container" style={{ width: size, height: size }}>
            <svg className="progress-ring" width={size} height={size}>
                <defs>
                    <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="var(--gold)" />
                        <stop offset="100%" stopColor="var(--antique-gold)" />
                    </linearGradient>
                </defs>

                {/* Background circle */}
                <circle
                    className="progress-ring-bg"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                />

                {/* Progress circle */}
                <circle
                    className="progress-ring-progress"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    style={{ '--circumference': circumference } as React.CSSProperties}
                />
            </svg>

            {showValue && (
                <div className="progress-ring-content">
                    <span className="progress-ring-value">{Math.round(animatedValue)}</span>
                    {label && <span className="progress-ring-label">{label}</span>}
                </div>
            )}
        </div>
    );
}
