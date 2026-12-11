import React from 'react';
import { Mail, GraduationCap } from 'lucide-react';
import { links } from '../data/profile';

const GithubIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.34 6-1.5 6-6.76a5.5 5.5 0 0 0-1.5-3.89 5.5 5.5 0 0 0-.15-3.84s-1.15-.4-3.9 1.5a13.3 13.3 0 0 0-7 0c-2.75-1.9-3.9-1.5-3.9-1.5a5.5 5.5 0 0 0-.15 3.84 5.5 5.5 0 0 0-1.5 3.89c0 5.25 3 6.42 6 6.76a4.8 4.8 0 0 0-1 3.24v4" /><path d="M9 19c-4.3 1.4-5.3-2-8-3" /></svg>
);

const LinkedinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
);

const items = [
    { label: 'Google Scholar', href: links.scholar, icon: <GraduationCap size={18} aria-hidden="true" /> },
    { label: 'GitHub', href: links.github, icon: <GithubIcon /> },
    { label: 'LinkedIn', href: links.linkedin, icon: <LinkedinIcon /> },
    { label: 'Email', href: links.email, icon: <Mail size={18} aria-hidden="true" /> },
];

const SocialIcons: React.FC = () => (
    <ul className="social-icons">
        {items.map(item => (
            <li key={item.label}>
                <a
                    href={item.href}
                    {...(item.href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                    className="icon-link"
                    title={item.label}
                    aria-label={item.label}
                >
                    {item.icon}
                </a>
            </li>
        ))}
    </ul>
);

export default SocialIcons;
