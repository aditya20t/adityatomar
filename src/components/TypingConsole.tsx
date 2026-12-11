import React, { useEffect, useState } from 'react';

const ROLES = ['NLP', 'ML', 'Speech AI', 'Diffusion AI', 'AI Alignment'];
const TYPE_MS = 150;
const DELETE_MS = 50;
const PAUSE_MS = 2000;

/** The terminal-style box that types out research areas. */
const TypingConsole: React.FC = () => {
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    // One timer per step, always cleared on re-render or unmount.
    useEffect(() => {
        const role = ROLES[roleIndex];
        let delay: number;
        let step: () => void;
        if (!isDeleting && displayText === role) {
            delay = PAUSE_MS;
            step = () => setIsDeleting(true);
        } else if (isDeleting && displayText === '') {
            delay = TYPE_MS;
            step = () => {
                setIsDeleting(false);
                setRoleIndex(i => (i + 1) % ROLES.length);
            };
        } else if (isDeleting) {
            delay = DELETE_MS;
            step = () => setDisplayText(role.slice(0, displayText.length - 1));
        } else {
            delay = TYPE_MS;
            step = () => setDisplayText(role.slice(0, displayText.length + 1));
        }
        const timer = setTimeout(step, delay);
        return () => clearTimeout(timer);
    }, [displayText, isDeleting, roleIndex]);

    return (
        // Screen readers get the full list once instead of every typed character.
        <div className="typing-console" role="img" aria-label={`Exploring: ${ROLES.join(', ')}`}>
            <div className="terminal-header" aria-hidden="true">
                <div className="window-dots">
                    <span className="window-dot red"></span>
                    <span className="window-dot yellow"></span>
                    <span className="window-dot green"></span>
                </div>
                <div className="terminal-title">latent_exploration.sh</div>
            </div>
            <div className="typing-line" aria-hidden="true">
                <span className="typing-prompt">$</span>
                <span className="typing-static">Exploring:</span>
                <span className="typing-dynamic">
                    {displayText}
                    <span className="typing-cursor">█</span>
                </span>
            </div>
        </div>
    );
};

export default TypingConsole;
