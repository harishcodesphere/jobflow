import type { ReactNode, HTMLAttributes } from 'react';
import './Card.css';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'gold' | 'glass';
    hover?: boolean;
    children: ReactNode;
}

export function Card({
    variant = 'default',
    hover = true,
    children,
    className = '',
    ...props
}: CardProps) {
    return (
        <div
            className={`card card-${variant} ${hover ? 'card-hover' : ''} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}

interface CardHeaderProps {
    title: string;
    subtitle?: string;
    icon?: ReactNode;
    action?: ReactNode;
}

export function CardHeader({ title, subtitle, icon, action }: CardHeaderProps) {
    return (
        <div className="card-header">
            <div className="card-header-content">
                {icon && <span className="card-header-icon">{icon}</span>}
                <div>
                    <h3 className="card-title">{title}</h3>
                    {subtitle && <p className="card-subtitle">{subtitle}</p>}
                </div>
            </div>
            {action && <div className="card-header-action">{action}</div>}
        </div>
    );
}

export function CardContent({ children, className = '' }: { children: ReactNode; className?: string }) {
    return <div className={`card-content ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = '' }: { children: ReactNode; className?: string }) {
    return <div className={`card-footer ${className}`}>{children}</div>;
}
