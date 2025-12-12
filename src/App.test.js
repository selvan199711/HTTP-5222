import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

beforeEach(() => {
  global.fetch = jest.fn((url) => {
    if (url.includes('/profile')) {
      return Promise.resolve({
        ok: true,
        status: 200,
        json: () =>
          Promise.resolve({
            name: 'Test Student',
            role: 'Full Stack Developer',
            about: 'Testing profile',
            headshot: 'https://example.com/headshot.jpg',
            stats: [],
            contact: {},
          }),
      });
    }
    if (url.includes('/projects')) {
      return Promise.resolve({
        ok: true,
        status: 200,
        json: () =>
          Promise.resolve([
            {
              id: '1',
              name: 'Demo Project',
              cover: 'https://example.com/project.jpg',
              url: 'https://example.com',
              description: 'Test',
              tags: [],
            },
          ]),
      });
    }
    return Promise.resolve({
      ok: true,
      status: 200,
      json: () => Promise.resolve([]),
    });
  });
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('renders navigation with student name', async () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
  const matches = await screen.findAllByText(/test student/i);
  expect(matches.length).toBeGreaterThan(0);
});
