import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import PublicationCard from '../components/PublicationCard';
import publicationsData from '../data/publications.json';
import { links } from '../data/profile';
import { usePageTitle } from '../usePageTitle';

const Publications: React.FC = () => {
    usePageTitle('Publications');
    return (
        <PageLayout
            title="Publications"
            description="Benchmarks and methods for measuring bias, stereotypes and cultural robustness in language models. First author on each paper."
            intro={
                <a href={links.scholar} target="_blank" rel="noopener noreferrer" className="text-link">
                    Google Scholar
                    <ArrowUpRight size={16} aria-hidden="true" />
                </a>
            }
        >
            <div className="publications-list">
                {publicationsData.map(pub => (
                    <PublicationCard key={pub.slug} pub={pub} headingLevel="h2" />
                ))}
            </div>
        </PageLayout>
    );
};

export default Publications;
