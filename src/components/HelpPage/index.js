import { useState } from 'react';
import './index.css';

const FAQ = [
  {
    q: 'How are questions chosen?',
    a: 'Questions come from the role you pick. Natalie asks one question at a time. Resume-based questions are not connected yet.',
  },
  {
    q: 'Why does voice input not work?',
    a: 'Voice answers use your browser speech recognition, which works best in Chrome or Edge. Allow microphone access when prompted, or type your answer in Notes.',
  },
  {
    q: 'How is my score calculated?',
    a: 'Each answer is scored across five categories: technical accuracy, communication, confidence, problem solving and completeness. Coding rounds also count the test cases you pass.',
  },
  {
    q: 'Is my resume stored?',
    a: 'A resume you add is kept only in this browser session. You can remove it at any time from the setup page.',
  },
];

export default function HelpPage() {
  const [open, setOpen] = useState(0);

  return (
    <div className="page help">
      <header className="page__head">
        <div>
          <p className="eyebrow">Help</p>
          <h1>How can we help?</h1>
          <p className="page__sub">Quick answers about practice sessions, voice input and scoring.</p>
        </div>
      </header>

      <div className="help__grid">
        <section className="card">
          <h2>Frequently asked</h2>
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className={`faq${isOpen ? ' is-open' : ''}`}>
                <button
                  className="faq__q"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  {item.q}
                  <span aria-hidden="true">{isOpen ? '–' : '+'}</span>
                </button>
                {isOpen && <p className="faq__a">{item.a}</p>}
              </div>
            );
          })}
        </section>

        <aside className="card help__side">
          <h2>Still stuck?</h2>
          <p>Email us and include your session ID so we can find your attempt.</p>
          <a className="btn btn-primary" href="mailto:support@mockroom.app">Contact support</a>
          <h3>Tips</h3>
          <ul>
            <li>Use Chrome or Edge for voice answers.</li>
            <li>Allow microphone access when the browser asks.</li>
            <li>Think out loud. You are scored on your reasoning, not only the final answer.</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
