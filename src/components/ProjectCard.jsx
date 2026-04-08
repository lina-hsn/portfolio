import { useState } from 'react';
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
  const [imageError, setImageError] = useState(false);
  
  const defaultImage = '/images/placeholder.jpg';
  
  const handleImageError = () => {
    setImageError(true);
  };
  
  return (
    <div className="project-card">
      <div className="project-image">
        <img 
          src={imageError ? defaultImage : project.image} 
          alt={project.title}
          onError={handleImageError}
          loading="lazy"
        />
      </div>
      <div className="project-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="technologies">
          {project.technologies.map((tech, index) => (
            <span key={index} className="tech-tag">{tech}</span>
          ))}
        </div>
        {}
      </div>
    </div>
  );
};

export default ProjectCard;