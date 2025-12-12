import { Routes, Route } from 'react-router-dom';
import './App.css';
import usePortfolioData from './hooks/usePortfolioData';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function App() {
  const { profile, projects, experience, testimonials, loading, error } = usePortfolioData();

  return (
    <div className="app">
      <NavBar name={profile.name} role={profile.role} />
      {error && <div className="status-banner">{error}</div>}
      <main>
        <Routes>
          <Route
            path="/"
            element={<Home profile={profile} projects={projects} testimonials={testimonials} loading={loading} />}
          />
          <Route path="/projects" element={<Projects projects={projects} />} />
          <Route path="/experience" element={<Experience experience={experience} />} />
          <Route path="/contact" element={<Contact contact={profile.contact} location={profile.location} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer name={profile.name} />
    </div>
  );
}

export default App;
