const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4000/api';

const buildUrl = (path) => {
  if (!path.startsWith('/')) {
    return `${API_BASE_URL}/${path}`;
  }
  return `${API_BASE_URL}${path}`;
};

const request = async (path, options = {}) => {
  const resp = await fetch(buildUrl(path), {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });
  if (!resp.ok) {
    const message = await resp.text();
    throw new Error(message || 'Request failed');
  }
  if (resp.status === 204) {
    return null;
  }
  return resp.json();
};

export const fetchProfile = () => request('/profile');
export const fetchProjects = () => request('/projects');
export const fetchExperience = () => request('/experience');
export const fetchTestimonials = () => request('/testimonials');

export const submitContactMessage = (payload) =>
  request('/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
