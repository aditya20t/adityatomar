import React from 'react';
import { motion } from 'framer-motion';
import newsData from '../data/news.json';

const renderContent = (content: string) => {
    const parts = content.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={index} className="terminal-strong">{part.slice(2, -2)}</strong>;
        }
        return part;
    });
};

const Prompt: React.FC = () => (
    <span className="terminal-prompt" aria-hidden="true">
        <span className="prompt-user">aditya</span>
        <span className="prompt-at">@</span>
        <span className="prompt-host">activity</span>
        <span className="prompt-sep">:</span>
        <span className="prompt-path">~</span>
        <span className="prompt-char">$</span>
    </span>
);

// Newest first. Dates are "YYYY-MM", so string order is date order.
const sortedNews = [...newsData].sort((a, b) => b.date.localeCompare(a.date));

/** The activity feed, styled as a terminal log. */
const News: React.FC = () => {
    return (
        <div className="terminal-window">
            <div className="terminal-header" aria-hidden="true">
                <div className="window-dots">
                    <span className="window-dot red"></span>
                    <span className="window-dot yellow"></span>
                    <span className="window-dot green"></span>
                </div>
                <div className="terminal-title">activity.log</div>
            </div>

            <ul className="terminal-body">
                {sortedNews.map((item, index) => (
                    <motion.li
                        key={item.id}
                        className="terminal-line"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                        <Prompt />
                        <time className="terminal-date" dateTime={item.date}>[{item.date}]</time>
                        <span className="terminal-content">
                            {renderContent(item.content)}
                        </span>
                    </motion.li>
                ))}
                <li className="terminal-line" aria-hidden="true">
                    <Prompt />
                    <span className="terminal-cursor">█</span>
                </li>
            </ul>
        </div>
    );
};

export default News;
