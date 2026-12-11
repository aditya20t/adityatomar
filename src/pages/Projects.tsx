import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import ProjectCard from '../components/ProjectCard';
import projectsData from '../data/projects.json';
import { links } from '../data/profile';
import { usePageTitle } from '../usePageTitle';

const Projects: React.FC = () => {
    usePageTitle('Projects');
    return (
        <PageLayout
            title="Projects"
            description="Research projects in alignment and fairness, and software I have built and shipped."
            intro={
                <a href={links.github} target="_blank" rel="noopener noreferrer" className="text-link">
                    GitHub
                    <ArrowUpRight size={16} aria-hidden="true" />
                </a>
            }
        >
            <div className="projects-grid">
                {projectsData.map(project => (
                    <ProjectCard key={project.slug} project={project} />
                ))}
            </div>
        </PageLayout>
    );
};

export default Projects;
