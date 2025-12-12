import { useEffect, useState } from 'react';
import {
  fetchExperience,
  fetchProfile,
  fetchProjects,
  fetchTestimonials,
} from '../services/api';
import {
  fallbackExperience,
  fallbackProfile,
  fallbackProjects,
  fallbackTestimonials,
} from '../data/fallback';

const normalizeObject = (payload, fallbackValue) => {
  if (payload && typeof payload === 'object' && !Array.isArray(payload)) {
    return payload.data && typeof payload.data === 'object' ? payload.data : payload;
  }
  return fallbackValue;
};

const normalizeArray = (payload, fallbackValue) => {
  if (Array.isArray(payload) && payload.length) {
    return payload;
  }
  if (payload && Array.isArray(payload.data) && payload.data.length) {
    return payload.data;
  }
  return fallbackValue;
};

const usePortfolioData = () => {
  const [profile, setProfile] = useState(fallbackProfile);
  const [projects, setProjects] = useState(fallbackProjects);
  const [experience, setExperience] = useState(fallbackExperience);
  const [testimonials, setTestimonials] = useState(fallbackTestimonials);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        const [profileResp, projectResp, experienceResp, testimonialResp] = await Promise.all([
          fetchProfile(),
          fetchProjects(),
          fetchExperience(),
          fetchTestimonials(),
        ]);
        if (!isMounted) {
          return;
        }
        setProfile(normalizeObject(profileResp, fallbackProfile));
        setProjects(normalizeArray(projectResp, fallbackProjects));
        setExperience(normalizeArray(experienceResp, fallbackExperience));
        setTestimonials(normalizeArray(testimonialResp, fallbackTestimonials));
        setError('');
      } catch (err) {
        if (!isMounted) {
          return;
        }
        setError('Live data unavailable. Showing studio data instead.');
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    load();
    return () => {
      isMounted = false;
    };
  }, []);

  return { profile, projects, experience, testimonials, loading, error };
};

export default usePortfolioData;
