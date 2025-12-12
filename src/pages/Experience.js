import ExperienceItem from '../components/ExperienceItem';

const Experience = ({ experience = [] }) => {
  return (
    <div className="page">
      <section className="section">
        <div className="section__header">
          <h1>Experience</h1>
          <p>Roles that helped me pair React front ends with Express APIs and MongoDB collections.</p>
        </div>
        <div className="experience-list">
          {experience.map((item) => (
            <ExperienceItem key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Experience;
