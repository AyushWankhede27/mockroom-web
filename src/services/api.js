import { SESSIONS } from '../data/mock.js';

const BASE = import.meta.env.VITE_API_URL || '';
const USE_MOCK = !BASE;
const TOKEN_KEY = 'mockroom.token';

const delay = (value, ms = 350) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

async function request(path, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const api = {
  async login(email, password) {
    if (USE_MOCK) {
      if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 8) {
        throw new Error('Email or password is incorrect.');
      }
      const name = email
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
      return delay({ name, email });
    }
    const data = await request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    localStorage.setItem(TOKEN_KEY, data.token);
    return data.user;
  },

  async register(name, email, password) {
    if (USE_MOCK) {
      if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8) {
        throw new Error('Enter your name, a valid email and a password of at least 8 characters.');
      }
      return delay({ name: name.trim(), email });
    }
    const data = await request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    localStorage.setItem(TOKEN_KEY, data.token);
    return data.user;
  },

  getSessions() {
    return USE_MOCK ? delay(SESSIONS) : request('/api/sessions');
  },

  getSession(id) {
    if (USE_MOCK) return delay(SESSIONS.find((s) => s.id === id) ?? SESSIONS[0]);
    return request(`/api/sessions/${id}`);
  },

  saveSession(payload) {
    if (USE_MOCK) return delay({ id: `s-${Date.now().toString(36)}` });
    return request('/api/sessions', { method: 'POST', body: JSON.stringify(payload) });
  },

  async speak(text) {
    if (!USE_MOCK) {
      try {
        const token = localStorage.getItem(TOKEN_KEY);
        const res = await fetch(`${BASE}/api/tts`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({ text }),
        });
        if (res.ok) {
          const blob = await res.blob();
          await new Audio(URL.createObjectURL(blob)).play();
          return;
        }
      } catch {
        // Fall through to the browser voice below.
      }
    }
    return browserSpeak(text);
  },
};

function browserSpeak(text) {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) return resolve();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.onend = resolve;
    utterance.onerror = resolve;
    window.speechSynthesis.speak(utterance);
  });
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}
