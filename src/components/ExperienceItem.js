const ExperienceItem = ({ item }) => {
  return (
    <article className="experience-item">
      <div className="experience-item__time">
        <span>{item.start}</span>
        <span>→</span>
        <span>{item.end}</span>
      </div>
      <div className="experience-item__body">
        <h3>
          {item.title} · {item.company}
        </h3>
        <p>{item.summary}</p>
        <div className="tag-row">
          {item.stack?.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>
    </article>
  );
};

export default ExperienceItem;
