import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import SectionReveal from './SectionReveal';

interface HomeSectionProps {
    id: string;
    title: string;
    /** Optional link on the right of the header: an internal path or an external URL. */
    action?: { label: string; to: string };
    children: React.ReactNode;
}

const HomeSection: React.FC<HomeSectionProps> = ({ id, title, action, children }) => {
    const external = action?.to.startsWith('http');
    return (
        <SectionReveal>
            <section id={id} className="home-section" aria-labelledby={`${id}-title`}>
                <header className="section-header">
                    <h2 id={`${id}-title`} className="section-title">{title}</h2>
                    {action && (external ? (
                        <a href={action.to} target="_blank" rel="noopener noreferrer" className="text-link">
                            {action.label}
                            <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                    ) : (
                        <Link to={action.to} className="text-link">
                            {action.label}
                            <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                    ))}
                </header>
                {children}
            </section>
        </SectionReveal>
    );
};

export default HomeSection;
