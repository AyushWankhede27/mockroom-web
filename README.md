# MockRoom web

React frontend for the AI mock interview platform. Runs on built-in mock data until `VITE_API_URL` points at the Express backend.

## Run locally

```bash
npm install
npm run dev
```

## Structure

```
src/
  components/           one folder per component, each with index.js + index.css
    Navbar/  LoginPage/  LoginPreview/  Dashboard/  StatCard/  RoleSelector/
    ResumeUpload/  HistoryList/  HistoryPage/  InterviewRoom/  VoicePanel/
    CodeEditor/  FeedbackReport/  ScoreCard/  HelpPage/  Icon/
  context/AuthContext.jsx   sign-in state
  services/api.js           backend calls, Murf TTS, browser speech fallback
  services/runner.js        runs coding tests against the candidate's function
  data/mock.js              roles, questions and sample sessions
  index.css                 design tokens and shared classes
```

## Deploy

- Frontend: Vercel or Netlify. Set `VITE_API_URL` to the backend URL.
- Backend (next step): Express and MongoDB Atlas on Render or Railway. It must expose `POST /api/auth/login`, `GET /api/sessions`, `GET /api/sessions/:id` and `POST /api/tts`, and keep the Murf API key on the server.
