import ProjectCard from '../components/ProjectCard';

const Projects = ({ projects = [] }) => {
  return (
    <div className="page">
      <section className="section">
        <div className="section__header">
          <h1>Project Archive</h1>
          <p>React and Express builds wired into MongoDB, payment services, and design systems.</p>
        </div>
        <div className="grid grid--2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Projects;
