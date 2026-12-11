import React from 'react';
import PageLayout from '../components/PageLayout';
import Timeline from '../components/Timeline';
import HonorList from '../components/HonorList';
import { awards, education, teaching } from '../data/education';
import { usePageTitle } from '../usePageTitle';

const Education: React.FC = () => {
    usePageTitle('Education');
    return (
        <PageLayout
            title="Education"
            description="Research degree at IIT Bombay's CFILT lab, working on stereotypes and bias in language models."
        >
            <Timeline entries={education} headingLevel="h2" />

            <section className="subsection" aria-labelledby="teaching-title">
                <h2 id="teaching-title" className="section-title">Teaching and service</h2>
                <HonorList items={teaching} />
            </section>

            <section className="subsection" aria-labelledby="awards-title">
                <h2 id="awards-title" className="section-title">Awards</h2>
                <HonorList items={awards} />
            </section>
        </PageLayout>
    );
};

export default Education;
