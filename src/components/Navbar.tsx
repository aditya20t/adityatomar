import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Menu, X } from 'lucide-react';
import { navLinks } from '../routes';
import { resumeUrl } from '../data/profile';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        // Also run once on mount: a reload keeps the old scroll position, and
        // the navbar should not start transparent over the page content.
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsOpen(false);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    const toggleMenu = () => setIsOpen(open => !open);
    const closeMenu = () => setIsOpen(false);

    const navClass = ['navbar', scrolled && 'scrolled', isOpen && 'menu-open'].filter(Boolean).join(' ');

    return (
        <nav className={navClass}>
            <div className="container nav-container">
                <Link to="/" className="nav-logo" onClick={closeMenu}>
                    Adi<span className="logo-at">@</span><span>DeepMechanix</span>
                </Link>

                <div className="nav-actions">
                    {/* Desktop links */}
                    <div className="nav-links desktop-only">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                end
                                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                            >
                                {({ isActive }) => (
                                    <>
                                        {link.name}
                                        {isActive && (
                                            <motion.div
                                                layoutId="underline"
                                                className="nav-underline"
                                                initial={false}
                                            />
                                        )}
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </div>

                    <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-outline nav-cv desktop-only">
                        <FileText size={15} aria-hidden="true" />
                        CV
                    </a>

                    <div className="nav-controls">
                        <button
                            className="mobile-menu-toggle"
                            onClick={toggleMenu}
                            aria-label={isOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={isOpen}
                            aria-controls="mobile-nav"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu, anchored directly under the navbar */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id="mobile-nav"
                        className="mobile-nav-overlay"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                    >
                        <div className="mobile-links">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.path}
                                    to={link.path}
                                    end
                                    onClick={closeMenu}
                                    className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}
                                >
                                    {link.name}
                                </NavLink>
                            ))}
                            <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-outline mobile-cv" onClick={closeMenu}>
                                <FileText size={16} aria-hidden="true" />
                                Download CV
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
