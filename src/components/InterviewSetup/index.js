import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../Icon/index.js';
import RoleSelector from '../RoleSelector/index.js';
import ResumeUpload from '../ResumeUpload/index.js';
import './index.css';

export default function InterviewSetup() {
  const navigate = useNavigate();
  const [role, setRole] = useState('frontend');
  const [resume, setResume] = useState(null);

  return (
    <div className="page setup">
      <header className="page__head">
        <div>
          <p className="eyebrow">Interview</p>
          <h1>Set up your practice</h1>
          <p className="page__sub">Choose a role, then start. Natalie asks voice questions and a coding task.</p>
        </div>
      </header>

      <div className="setup__grid">
        <section className="card">
          <h2>1. Choose a role</h2>
          <p className="muted setup__hint">Questions come from the role you pick.</p>
          <RoleSelector value={role} onChange={setRole} />
        </section>

        <section className="card">
          <h2>2. Add your resume <span className="muted setup__optional">optional</span></h2>
          <p className="muted setup__hint">Stored for this session only.</p>
          <ResumeUpload file={resume} onFile={setResume} />
        </section>
      </div>

      <div className="card setup__actions">
        <p className="muted">Your answers are scored when you finish. You can end early at any time.</p>
        <button className="btn btn-primary" onClick={() => navigate(`/interview/${role}`)}>
          Start interview <Icon name="arrow" size={16} />
        </button>
      </div>
    </div>
  );
}
