const Hero = ({ profile }) => {
  return (
    <section className="hero">
      <div className="hero__text">
        <p className="hero__eyebrow">Now booking January 2026</p>
        <h1>{profile.name}</h1>
        <h2>{profile.role}</h2>
        <p>{profile.about}</p>
        <div className="hero__cta">
          <a className="btn primary" href={profile.resumeUrl || '#'} target="_blank" rel="noreferrer">
            Download Resume
          </a>
          <a className="btn ghost" href="#featured-projects">
            View Projects
          </a>
        </div>
        <div className="hero__stats">
          {profile.stats &&
            profile.stats.map((stat) => (
              <div key={stat.label}>
                <span>{stat.value}</span>
                <small>{stat.label}</small>
              </div>
            ))}
        </div>
      </div>
      <div className="hero__media">
        <img src={profile.headshot} alt={profile.name} />
      </div>
    </section>
  );
};

export default Hero;
