import { useState } from 'react';
import { projectsData } from '../data/projectsData';
import ProjectCard from './ProjectCard';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  
  const technologies = ['all', ...new Set(projectsData.flatMap(p => p.technologies))];
  
  const filteredProjects = projectsData.filter(project => {
    const matchesFilter = filter === 'all' || project.technologies.includes(filter);
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section className="projects-section">
      <div className="container">
        <h2>Mes Projets</h2>
        
        <div className="filters">
          <input
            type="text"
            placeholder="Rechercher un projet..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          
          <div className="tech-filters">
            {technologies.map(tech => (
              <button
                key={tech}
                onClick={() => setFilter(tech)}
                className={`filter-btn ${filter === tech ? 'active' : ''}`}
              >
                {tech === 'all' ? 'Tous' : tech}
              </button>
            ))}
          </div>
        </div>
        
        <div className="projects-grid">
          {filteredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;