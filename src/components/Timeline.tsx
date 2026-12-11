import React, { useId } from 'react';
import { motion } from 'framer-motion';
import type { TimelineEntry, TimelineLogo } from '../data/types';

const IBMLogo: React.FC = () => {
    // Each logo needs its own pattern id: duplicate ids in one document are invalid
    // and make every logo point at the first pattern.
    const patternId = `ibm-stripes-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={50} height={20} viewBox="0 0 80 32" role="img" aria-label="IBM">
            <defs>
                <pattern id={patternId} width="10" height="4" patternUnits="userSpaceOnUse">
                    <rect width="10" height="2" fill="currentColor" />
                </pattern>
            </defs>
            <text x="0" y="26" fontFamily="Arial Black, Impact, sans-serif" fontWeight="900" fontSize="36" letterSpacing="-2" fill={`url(#${patternId})`}>IBM</text>
        </svg>
    );
};

const logos: Record<TimelineLogo, React.FC> = {
    ibm: IBMLogo,
};

interface TimelineProps {
    entries: TimelineEntry[];
    /** Use h2 when the timeline sits directly under the page's h1, h3 under a section h2. */
    headingLevel?: 'h2' | 'h3';
}

/**
 * Vertical timeline. Its layout follows the width it is given (a container
 * query), not the screen: with room, the dates get their own column.
 */
const Timeline: React.FC<TimelineProps> = ({ entries, headingLevel = 'h3' }) => {
    const Heading = headingLevel;
    return (
        <div className="timeline-wrap">
            <ol className="timeline">
                {entries.map((entry, index) => {
                    const Logo = entry.logo ? logos[entry.logo] : null;
                    const current = entry.period.endsWith('Present');
                    return (
                        <motion.li
                            key={entry.id}
                            className="timeline-item"
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                        >
                            <p className="timeline-period">
                                {entry.period}
                                {current && <span className="current-badge">Current</span>}
                            </p>
                            <span className={`timeline-dot${current ? ' is-current' : ''}`} aria-hidden="true" />
                            <article className="timeline-card">
                                <header className="timeline-header">
                                    <div>
                                        <Heading className="timeline-title">{entry.title}</Heading>
                                        <p className="timeline-organization">{entry.organization}</p>
                                    </div>
                                    {Logo && (
                                        <span className="timeline-logo">
                                            <Logo />
                                        </span>
                                    )}
                                </header>
                                <ul className="timeline-highlights">
                                    {entry.highlights.map(highlight => (
                                        <li key={highlight}>{highlight}</li>
                                    ))}
                                </ul>
                            </article>
                        </motion.li>
                    );
                })}
            </ol>
        </div>
    );
};

export default Timeline;
