const ProjectCard = ({ project }) => {
  return (
    <article className="project-card">
      <div className="project-card__media">
        <img src={project.cover} alt={project.name} />
      </div>
      <div className="project-card__body">
        <div className="project-card__header">
          <h3>{project.name}</h3>
          <a href={project.url} target="_blank" rel="noreferrer">
            Visit ↗
          </a>
        </div>
        <p>{project.description}</p>
        <div className="tag-row">
          {project.tags?.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
