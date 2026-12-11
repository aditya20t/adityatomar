import React from 'react';
import Profile from '../components/Profile';
import About from '../components/About';
import News from '../components/News';
import Timeline from '../components/Timeline';
import Skills from '../components/Skills';
import ProjectCard from '../components/ProjectCard';
import PublicationCard from '../components/PublicationCard';
import HomeSection from '../components/HomeSection';
import projectsData from '../data/projects.json';
import publicationsData from '../data/publications.json';
import { experience } from '../data/experience';
import { links } from '../data/profile';
import { usePageTitle } from '../usePageTitle';

const Home: React.FC = () => {
    usePageTitle();
    const featuredProjects = projectsData.filter(project => project.featured);

    return (
        <div className="container split-layout home-layout">
            <aside className="split-aside home-aside">
                <Profile />
            </aside>

            <div className="split-main">
                <HomeSection id="about" title="About">
                    <About />
                </HomeSection>

                <HomeSection id="activity" title="Activity">
                    <News />
                </HomeSection>

                <HomeSection id="experience" title="Experience" action={{ label: 'Experience page', to: '/experience' }}>
                    <Timeline entries={experience} />
                </HomeSection>

                <HomeSection id="publications" title="Selected publications" action={{ label: 'Google Scholar', to: links.scholar }}>
                    <div className="publications-list">
                        {publicationsData.map(pub => (
                            <PublicationCard key={pub.slug} pub={pub} />
                        ))}
                    </div>
                </HomeSection>

                <HomeSection id="projects" title="Featured projects" action={{ label: `All ${projectsData.length} projects`, to: '/projects' }}>
                    <div className="projects-grid">
                        {featuredProjects.map(project => (
                            <ProjectCard key={project.slug} project={project} />
                        ))}
                    </div>
                </HomeSection>

                <HomeSection id="skills" title="Expertise and tools">
                    <Skills />
                </HomeSection>
            </div>
        </div>
    );
};

export default Home;
