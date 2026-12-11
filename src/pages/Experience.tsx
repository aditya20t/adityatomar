import React from 'react';
import { FileText } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import Timeline from '../components/Timeline';
import { experience } from '../data/experience';
import { resumeUrl } from '../data/profile';
import { usePageTitle } from '../usePageTitle';

const Experience: React.FC = () => {
    usePageTitle('Experience');
    return (
        <PageLayout
            title="Experience"
            description="Industry work on document intelligence, and research internships at IBM Research on retrieval, reasoning and bias."
            intro={
                <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                    <FileText size={16} aria-hidden="true" />
                    Download CV
                </a>
            }
        >
            <Timeline entries={experience} headingLevel="h2" />
        </PageLayout>
    );
};

export default Experience;
