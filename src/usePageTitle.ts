import { useEffect } from 'react';

const SITE_NAME = 'Aditya Tomar';
const DEFAULT_TITLE = `${SITE_NAME} | Research & AI`;

/** Sets the browser tab title for the current page. Pass nothing for the home page. */
export function usePageTitle(page?: string) {
    useEffect(() => {
        document.title = page ? `${page} | ${SITE_NAME}` : DEFAULT_TITLE;
    }, [page]);
}
