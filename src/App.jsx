import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import Sidebar from './components/Sidebar/index.js';
import LoginPage from './components/LoginPage/index.js';
import Dashboard from './components/Dashboard/index.js';
import InterviewSetup from './components/InterviewSetup/index.js';
import InterviewRoom from './components/InterviewRoom/index.js';
import FeedbackReport from './components/FeedbackReport/index.js';
import HistoryPage from './components/HistoryPage/index.js';
import HelpPage from './components/HelpPage/index.js';
import Profile from './components/Profile/index.js';

function Protected({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const { user } = useAuth();

  return (
    <div className={`app${user ? '' : ' app--bare'}`}>
      {user && <Sidebar />}
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Navigate to={user ? '/dashboard' : '/login'} replace />} />
          <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <LoginPage />} />
          <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
          <Route path="/interview" element={<Protected><InterviewSetup /></Protected>} />
          <Route path="/interview/:roleId" element={<Protected><InterviewRoom /></Protected>} />
          <Route path="/feedback" element={<Protected><FeedbackReport /></Protected>} />
          <Route path="/feedback/:sessionId" element={<Protected><FeedbackReport /></Protected>} />
          <Route path="/history" element={<Protected><HistoryPage /></Protected>} />
          <Route path="/profile" element={<Protected><Profile /></Protected>} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
