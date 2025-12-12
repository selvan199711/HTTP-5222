import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="page">
      <section className="section">
        <div className="section__header">
          <h1>Page not found</h1>
          <p>The page you are looking for moved or never existed.</p>
          <Link className="btn primary" to="/">
            Go Home
          </Link>
        </div>
      </section>
    </div>
  );
};

export default NotFound;
