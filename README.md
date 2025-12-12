# Portfolio Front-End

React build for the Assignment 1 Express + MongoDB API. The app pulls profile, project, experience, and testimonial data from the backend API and falls back to studio data when the API is offline.

## Local setup

```bash
cd frontend
npm install
npm start
```

Create a `.env` file in the same folder if you need to point the app at a deployed API:

```
REACT_APP_API_BASE_URL=https://your-assignment-one-api.com/api
```

The default base URL is `http://localhost:4000/api`, so run your Assignment 1 Express server on that origin (or change the env var). Make sure CORS is enabled on the API.

## Available scripts

- `npm start` – run the dev server on http://localhost:3000.
- `npm test` – run the unit tests (includes a mock fetch implementation).
- `npm run build` – create the production build for deployment (Vercel, Netlify, etc.).

## Deployment

Deploy the `build` folder to Vercel or any static hosting service. If the Express API is also deployed (Render, Railway, etc.), set `REACT_APP_API_BASE_URL` as an environment variable on your hosting provider so the React app hits the live API.
