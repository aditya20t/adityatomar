import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Link as LinkIcon, BookOpen, ChevronUp, ExternalLink } from 'lucide-react';
import type { Publication } from '../data/types';

const SELF = 'Aditya Tomar';

const PublicationCard: React.FC<{ pub: Publication; headingLevel?: 'h2' | 'h3' }> = ({ pub, headingLevel = 'h3' }) => {
    const [showAbstract, setShowAbstract] = React.useState(false);
    const Heading = headingLevel;
    // Year straight from the ISO string: new Date(...).getFullYear() uses the
    // visitor's time zone, so "2025-01-01T00:00:00Z" would read 2024 west of UTC.
    const year = pub.date.slice(0, 4);

    return (
        <article className="publication-card">
            <div className="pub-venue">
                <span className="venue-badge" title={pub.publication}>{pub.venue}</span>
                <span className="pub-year">{year}</span>
            </div>
            <div className="pub-body">
                <Heading className="pub-title">{pub.title}</Heading>
                <p className="pub-authors">
                    {pub.authors.map((author, i) => (
                        <React.Fragment key={author}>
                            {i > 0 && ', '}
                            {author === SELF ? <strong>{author}</strong> : author}
                        </React.Fragment>
                    ))}
                </p>
                <p className="pub-journal">{pub.publication}</p>
                <div className="pub-actions">
                    {pub.url_pdf && (
                        <a href={pub.url_pdf} target="_blank" rel="noopener noreferrer" className="pub-link">
                            <FileText size={15} aria-hidden="true" />
                            PDF
                        </a>
                    )}
                    {pub.doi && (
                        <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className="pub-link">
                            <LinkIcon size={15} aria-hidden="true" />
                            DOI
                        </a>
                    )}
                    {pub.links.map(link => (
                        <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="pub-link">
                            <ExternalLink size={15} aria-hidden="true" />
                            {link.name}
                        </a>
                    ))}
                    {/* The toggle would do nothing for a publication without an abstract. */}
                    {pub.abstract && (
                        <button
                            className={`pub-link pub-details-btn ${showAbstract ? 'active' : ''}`}
                            onClick={() => setShowAbstract(!showAbstract)}
                            aria-expanded={showAbstract}
                        >
                            {showAbstract ? <ChevronUp size={15} aria-hidden="true" /> : <BookOpen size={15} aria-hidden="true" />}
                            {showAbstract ? 'Hide abstract' : 'Abstract'}
                        </button>
                    )}
                </div>
                <AnimatePresence initial={false}>
                    {showAbstract && (
                        <motion.div
                            className="pub-abstract"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                        >
                            <p>{pub.abstract.trim()}</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </article>
    );
};

export default PublicationCard;
