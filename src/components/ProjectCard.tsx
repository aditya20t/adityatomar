import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { Project } from '../data/types';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
    return (
        <article className="project-card">
            <div className="project-header">
                <h3 className="project-title">{project.title}</h3>
                {project.external_link && (
                    <a href={project.external_link} target="_blank" rel="noopener noreferrer" className="project-link" aria-label={`Open ${project.title}`} title={`Open ${project.title}`}>
                        <ExternalLink size={18} aria-hidden="true" />
                    </a>
                )}
            </div>
            <p className="project-summary">{project.summary}</p>
            <ul className="project-tags">
                {project.tags.map(tag => (
                    <li key={tag} className="tag">{tag}</li>
                ))}
            </ul>
        </article>
    );
};

export default ProjectCard;
