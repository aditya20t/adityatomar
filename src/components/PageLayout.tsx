import React from 'react';
import { motion } from 'framer-motion';

interface PageLayoutProps {
    title: string;
    description: string;
    /** Extra content under the description, such as links. */
    intro?: React.ReactNode;
    children: React.ReactNode;
}

/**
 * Shared layout for the inner pages: on wide screens the title and intro sit in
 * a sticky column on the left and the content fills the right; on small
 * screens they stack.
 */
const PageLayout: React.FC<PageLayoutProps> = ({ title, description, intro, children }) => {
    return (
        <div className="container split-layout">
            <motion.header
                className="split-aside page-intro"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
                <h1 className="page-title">{title}</h1>
                <p className="page-description">{description}</p>
                {intro}
            </motion.header>
            <div className="split-main">{children}</div>
        </div>
    );
};

export default PageLayout;
