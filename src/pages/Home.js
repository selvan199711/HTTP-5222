import Hero from '../components/Hero';
import ProjectCard from '../components/ProjectCard';
import TestimonialCard from '../components/TestimonialCard';

const Home = ({ profile, projects = [], testimonials = [], loading }) => {
  return (
    <div className="page">
      <Hero profile={profile} />
      <section className="section" id="featured-projects">
        <div className="section__header">
          <h2>Featured Builds</h2>
          <p>Selected projects powered by Express, MongoDB, Stripe, and headless CMS stacks.</p>
        </div>
        {loading && <p className="section__status">Loading live data...</p>}
        <div className="grid grid--2">
          {projects.slice(0, 2).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
      <section className="section">
        <div className="section__header">
          <h2>Testimonials</h2>
          <p>What collaborators say about working together.</p>
        </div>
        <div className="grid grid--3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </section>
      <section className="section">
        <div className="section__header">
          <h2>How I Work</h2>
        </div>
        <div className="pill-list">
          {profile.highlights?.map((highlight) => (
            <span key={highlight}>{highlight}</span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
