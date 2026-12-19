import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Icon from '../Icon/index.js';
import VoicePanel from '../VoicePanel/index.js';
import CodeEditor from '../CodeEditor/index.js';
import { QUESTIONS, ROLES } from '../../data/mock.js';
import { runTests } from '../../services/runner.js';
import { api } from '../../services/api.js';
import './index.css';

const formatTime = (s) =>
  `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

export default function InterviewRoom() {
  const { roleId = 'frontend' } = useParams();
  const navigate = useNavigate();
  const role = ROLES.find((r) => r.id === roleId) ?? ROLES[0];
  const questions = QUESTIONS[role.id] ?? QUESTIONS.frontend;

  const [index, setIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [answer, setAnswer] = useState('');
  const [code, setCode] = useState('');
  const [result, setResult] = useState(null);
  const [tab, setTab] = useState('notes');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const collected = useRef([]);

  const current = questions[index];
  const isLast = index === questions.length - 1;
  const isCode = current.type === 'code';

  useEffect(() => {
    const timer = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setCode(current.starter ?? '');
    setResult(null);
    setAnswer('');
    setTab(current.type === 'code' ? 'code' : 'notes');
  }, [current]);

  // Store the current answer before the form resets for the next question.
  const recordCurrent = () => {
    const entry = {
      questionId: current.id,
      type: current.type,
      question: current.text,
      answer: answer.trim(),
      code: isCode ? code : '',
      testsPassed: isCode && result ? result.passed ?? 0 : 0,
      testsTotal: isCode && result ? result.total ?? 0 : 0,
    };
    collected.current = [...collected.current.filter((a) => a.questionId !== current.id), entry];
    return collected.current;
  };

  const finish = async () => {
    const answers = recordCurrent();
    setSaving(true);
    setError('');
    try {
      const session = await api.saveSession({
        roleId: role.id,
        role: role.label,
        topic: `${role.label} mock interview`,
        answers,
      });
      navigate(`/feedback/${session.id}`);
    } catch (err) {
      setError(err.message || 'Could not save this session. Try again.');
      setSaving(false);
    }
  };

  const next = () => {
    if (isLast) return finish();
    recordCurrent();
    setIndex((i) => i + 1);
    return undefined;
  };

  const endEarly = () => {
    if (collected.current.length === 0 && !answer.trim()) return navigate('/dashboard');
    return finish();
  };

  const statusOf = (i) => (i < index ? 'done' : i === index ? 'current' : 'upcoming');

  return (
    <div className="page room">
      <header className="room__head">
        <div>
          <p className="eyebrow">{role.label} interview</p>
          <h1>Question {index + 1} of {questions.length}</h1>
        </div>
        <div className="room__meta">
          <span className="room__timer">
            <Icon name="clock" size={15} />
            {formatTime(elapsed)}
          </span>
          <button className="btn btn-ghost" onClick={endEarly} disabled={saving}>
            End session
          </button>
        </div>
      </header>

      <div className="room__progress" aria-hidden="true">
        <span style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
      </div>

      <div className="room__body">
        <div className="room__main">
          <VoicePanel key={current.id} question={current} role={role} onTranscript={setAnswer} />

          <section className="room__workspace card">
            <div className="room__tabs" role="tablist">
              {isCode && (
                <button role="tab" aria-selected={tab === 'code'} onClick={() => setTab('code')}>
                  <Icon name="code" size={15} /> Code
                </button>
              )}
              <button role="tab" aria-selected={tab === 'notes'} onClick={() => setTab('notes')}>
                Notes
              </button>
            </div>

            {isCode && tab === 'code' ? (
              <>
                <div className="room__editor">
                  <CodeEditor value={code} onChange={setCode} />
                </div>
                <div className="room__run">
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => setResult(runTests(code, current.tests, current.fnName))}
                  >
                    <Icon name="play" size={14} /> Run tests
                  </button>
                  {result && (
                    <span className={`room__result${result.passed === result.total ? ' is-pass' : ''}`}>
                      {result.error ? result.error : `${result.passed} / ${result.total} passed`}
                    </span>
                  )}
                </div>
              </>
            ) : (
              <textarea
                className="room__notes"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Your spoken answer appears here. You can also type notes."
              />
            )}
          </section>

          <footer className="room__foot">
            <p className={error ? 'room__error' : ''}>
              {error || current.hint || 'Think out loud and give one concrete example.'}
            </p>
            <button className="btn btn-primary" onClick={next} disabled={saving}>
              {saving ? 'Scoring…' : isLast ? 'Finish and see feedback' : 'Next question'}
              {!saving && <Icon name="arrow" size={16} />}
            </button>
          </footer>
        </div>

        <aside className="card room__side">
          <div className="card__head">
            <h2>Interview overview</h2>
            <span className="muted">{index + 1}/{questions.length}</span>
          </div>
          <ol className="room__list">
            {questions.map((q, i) => (
              <li key={q.id} className={`room__item is-${statusOf(i)}`}>
                <span className="room__check">
                  {i < index ? <Icon name="check" size={14} /> : i + 1}
                </span>
                <div>
                  <strong>{q.type === 'code' ? 'Coding task' : 'Spoken question'}</strong>
                  <span>{q.text}</span>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </div>
  );
}
