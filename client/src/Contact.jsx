import { useState } from 'react';
import { profile } from './data.js';

// No backend needed: Web3Forms (web3forms.com) emails each message to you.
// Get a free access key at https://web3forms.com (enter bishestasiwakoti392@gmail.com) and paste it below,
// or set VITE_WEB3FORMS_KEY in a .env file.
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || '016db3bb-8586-4357-a5e3-0f6a7d24028c';
const ENDPOINT = 'https://api.web3forms.com/submit';
const EMPTY = { name: '', email: '', message: '', botcheck: '' }; // "botcheck" is a hidden spam trap

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState({ kind: '', text: '' });
  const [busy, setBusy] = useState(false);
  const set = k => e => setForm({ ...form, [k]: e.target.value });

  const gmail = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + profile.email +
    '&su=' + encodeURIComponent('Portfolio message from ' + form.name) +
    '&body=' + encodeURIComponent(form.message + '\n\nFrom: ' + form.name + ' (' + form.email + ')');

  const send = async e => {
    e.preventDefault();
    if (busy) return;
    const name = form.name.trim(), email = form.email.trim(), message = form.message.trim();
    if (!name || !email || !message) return setState({ kind: 'err', text: 'Please fill in your name, email and message.' });

    // A page opened straight from a folder cannot use the form service, so open Gmail instead.
    if (window.location.protocol === 'file:') {
      window.open(gmail, '_blank', 'noopener');
      return setState({ kind: 'info', text: 'Press Send in the Gmail tab to deliver your message.' });
    }

    setBusy(true); setState({ kind: 'info', text: 'Sending…' });
    try {
      const r = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: ACCESS_KEY, name, email, message, botcheck: form.botcheck, subject: 'New portfolio message from ' + name, from_name: 'Portfolio website' }),
      });
      const data = await r.json();
      if (!r.ok || !data.success) throw new Error(data.message);
      setState({ kind: 'ok', text: 'Message sent. Thank you, I will reply to your email soon!' });
      setForm(EMPTY);
    } catch (err) {
      console.warn('Contact form:', err.message);
      setState({ kind: 'err', text: 'The message could not be sent. Please use the link below.' });
    }
    setBusy(false);
  };

  return (
    <form id="send-message" className="contact-form" onSubmit={send}>
      <input name="name" aria-label="Your name" placeholder="Your name" value={form.name} onChange={set('name')} maxLength={100} required autoComplete="name" />
      <input name="email" type="email" aria-label="Your email" placeholder="Your email" value={form.email} onChange={set('email')} maxLength={200} required autoComplete="email" />
      <textarea name="message" rows="5" aria-label="Your message" placeholder="Your message" value={form.message} onChange={set('message')} maxLength={5000} required />
      <input className="hp" name="botcheck" tabIndex="-1" autoComplete="off" aria-hidden="true" value={form.botcheck} onChange={set('botcheck')} />
      <button className="btn" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send message'}</button>
      {state.text && <p className={'status ' + state.kind} role="status">{state.text}</p>}
      {state.kind === 'err' && <p className="status"><a href={gmail} target="_blank" rel="noreferrer">Email me directly instead</a></p>}
    </form>
  );
}