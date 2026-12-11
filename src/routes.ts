// Single source of truth for the site's pages.
// The navbar renders these links, and vite.config.ts emits an HTML entry for
// each path so deep links work on GitHub Pages. Add a page here and in App.tsx.
export const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Experience', path: '/experience' },
    { name: 'Publications', path: '/publications' },
    { name: 'Projects', path: '/projects' },
    { name: 'Education', path: '/education' },
] as const;
