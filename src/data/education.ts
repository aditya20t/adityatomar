import type { Honor, TimelineEntry } from './types';

// Newest first.
export const education: TimelineEntry[] = [
    {
        id: 'iitb-ms',
        title: 'MS by Research, Computer Science and Engineering',
        organization: 'IIT Bombay, Mumbai',
        period: '2023 - 2026',
        highlights: [
            'CPI: 8.55/10',
            'Thesis: Stereotypes and Bias in Language Models',
            'Advisors: Prof. Pushpak Bhattacharyya (CFILT) and Prof. Soumen Chakrabarti',
        ],
    },
    {
        id: 'lnct-btech',
        title: 'BTech, Electrical and Electronics Engineering',
        organization: 'Lakshmi Narain College of Technology, Bhopal',
        period: '2018 - 2022',
        highlights: ['CPI: 8.32/10'],
    },
];

export const teaching: Honor[] = [
    {
        title: 'Teaching Assistant, IIT Bombay',
        detail: 'CS626 (Speech, NLP and the Web), CS772 (Deep Learning for NLP), CS217 (AI and Machine Learning), CS101',
    },
    {
        title: 'System Administrator, CFILT, IIT Bombay',
        detail: 'Krishna GPU server',
    },
];

export const awards: Honor[] = [
    {
        title: 'GATE Computer Science 2023',
        detail: 'All India Rank 170 of 75,000+ candidates',
    },
];
