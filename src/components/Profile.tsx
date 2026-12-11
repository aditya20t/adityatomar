import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, FileText, GraduationCap } from 'lucide-react';
import TypingConsole from './TypingConsole';
import SocialIcons from './SocialIcons';
import { researchInterests, resumeUrl } from '../data/profile';

/** The home page introduction: a sticky sidebar on wide screens, the hero on small ones. */
const Profile: React.FC = () => {
    return (
        <motion.div
            className="profile"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
            <p className="kicker">AI Engineer &amp; Researcher</p>
            <h1 className="profile-name">Aditya Tomar</h1>
            <p className="profile-tagline">Architecting the future of Alignment and Multimodal Intelligence.</p>

            <ul className="profile-facts">
                <li>
                    <Briefcase size={17} aria-hidden="true" />
                    <span>AI Engineer, Document Intelligence at <strong>DeepMechanix</strong></span>
                </li>
                <li>
                    <GraduationCap size={17} aria-hidden="true" />
                    <span>MS by Research, CSE, <strong>IIT Bombay</strong></span>
                </li>
            </ul>

            <TypingConsole />

            <div className="profile-actions">
                <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    <FileText size={17} aria-hidden="true" />
                    <span>Download CV</span>
                </a>
                <SocialIcons />
            </div>

            <div className="profile-interests">
                <h2 className="label">Research interests</h2>
                <ul className="chip-list">
                    {researchInterests.map(interest => (
                        <li key={interest} className="chip">{interest}</li>
                    ))}
                </ul>
            </div>
        </motion.div>
    );
};

export default Profile;
