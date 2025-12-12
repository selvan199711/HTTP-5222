import { Link, NavLink } from 'react-router-dom';

const NavBar = ({ name, role }) => {
  return (
    <header className="nav">
      <div className="nav__brand">
        <Link to="/">
          <span className="nav__title">{name || 'Portfolio'}</span>
          <span className="nav__subtitle">{role}</span>
        </Link>
      </div>
      <nav className="nav__links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/experience">Experience</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
};

export default NavBar;
