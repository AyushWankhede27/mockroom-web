import { useEffect, useRef, useState } from 'react';
import Icon from '../Icon/index.js';
import { api, stopSpeaking } from '../../services/api.js';
import './index.css';

const SpeechRecognitionAPI =
  typeof window !== 'undefined'
    ? window.SpeechRecognition || window.webkitSpeechRecognition
    : null;

export default function VoicePanel({ question, role, onTranscript }) {
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef(null);
  const finalRef = useRef('');

  const speakQuestion = () => {
    setSpeaking(true);
    api.speak(question.text).finally(() => setSpeaking(false));
  };

  useEffect(() => {
    speakQuestion();
    return () => {
      stopSpeaking();
      recognitionRef.current?.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.id]);

  const toggleMic = () => {
    if (!SpeechRecognitionAPI) return;

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const rec = new SpeechRecognitionAPI();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = 'en-US';

    rec.onresult = (event) => {
      let finalText = finalRef.current;
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const text = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalText += `${text} `;
        else interim += text;
      }
      finalRef.current = finalText;
      const full = `${finalText}${interim}`.trim();
      setTranscript(full);
      onTranscript(full);
    };

    rec.onend = () => setListening(false);
    rec.start();
    recognitionRef.current = rec;
    setListening(true);
  };

  const stateLabel = speaking ? 'Speaking' : listening ? 'Listening' : 'Ready';

  return (
    <section className="voice card">
      <div className="voice__head">
        <div>
          <p className="voice__name">Natalie</p>
          <p className="voice__role">AI interviewer · {role.label}</p>
        </div>
        <span
          className={`voice__state${speaking ? ' is-speaking' : ''}${listening ? ' is-listening' : ''}`}
        >
          {stateLabel}
        </span>
      </div>

      <div className={`voice__orb${speaking ? ' is-speaking' : ''}`} aria-hidden="true">
        <span>N</span>
      </div>

      <p className="voice__question">{question.text}</p>

      <div className={`voice__wave${listening ? ' is-active' : ''}`} aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <i key={i} style={{ animationDelay: `${i * 0.1}s` }} />
        ))}
      </div>

      <div className="voice__transcript" aria-live="polite">
        {transcript || <span className="voice__placeholder">Your answer will appear here as you speak.</span>}
      </div>

      <div className="voice__controls">
        <button
          className={`btn ${listening ? 'btn-danger' : 'btn-primary'}`}
          onClick={toggleMic}
          disabled={!SpeechRecognitionAPI}
        >
          <Icon name="mic" size={16} />
          {listening ? 'Stop answer' : 'Answer aloud'}
        </button>
        <button className="btn btn-ghost voice__replay" onClick={speakQuestion}>
          Replay question
        </button>
      </div>

      {!SpeechRecognitionAPI && (
        <p className="voice__note">Voice input works in Chrome or Edge. You can type your answer in Notes.</p>
      )}
    </section>
  );
}
