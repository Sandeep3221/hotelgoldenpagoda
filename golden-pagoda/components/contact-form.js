'use client';

import { useEffect, useState } from 'react';
import H from '@/lib/content';
import { I } from './icons';
const initial = {
  name: '',
  phone: '',
  email: '',
  topic: 'Room reservation',
  dates: '',
  message: '',
  consent: false,
};
export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState('');
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 4200);
    return () => clearTimeout(timer);
  }, [toast]);
  const change = (event) =>
    setValues((current) => ({
      ...current,
      [event.target.name]:
        event.target.type === 'checkbox' ? event.target.checked : event.target.value,
    }));
  const submit = (event) => {
    event.preventDefault();
    const invalid = Object.fromEntries(
      ['name', 'phone', 'email', 'message', 'consent'].map((name) => [
        name,
        name === 'consent'
          ? !values.consent
          : !values[name].trim() || (name === 'email' && !/^\S+@\S+\.\S+$/.test(values.email)),
      ]),
    );
    setErrors(invalid);
    if (Object.values(invalid).some(Boolean)) {
      setToast('Please fill in the highlighted fields.');
      return;
    }
    const body = `Name: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email}\nEnquiry: ${values.topic}\nDates: ${values.dates || '-'}\n\n${values.message}`;
    location.href = `mailto:${H.config.email}?subject=${encodeURIComponent('Website enquiry — ' + values.topic)}&body=${encodeURIComponent(body)}`;
    setToast('Thank you! Your email app has opened with your enquiry ready to send.');
    setValues(initial);
  };
  return (
    <>
      <form className="form" noValidate onSubmit={submit}>
        {[
          ['name', 'Full name *', 'text', 'name'],
          ['phone', 'Phone / WhatsApp *', 'tel', 'tel'],
          ['email', 'Email address *', 'email', 'email'],
        ].map(([name, label, type, autoComplete]) => (
          <div key={name} className={`field${errors[name] ? ' err' : ''}`}>
            <input
              id={`f-${name}`}
              name={name}
              type={type}
              placeholder=" "
              required
              autoComplete={autoComplete}
              value={values[name]}
              onChange={change}
            />
            <label htmlFor={`f-${name}`}>{label}</label>
          </div>
        ))}
        <div className="field">
          <select id="f-topic" name="topic" value={values.topic} onChange={change}>
            {[
              'Room reservation',
              'Group / corporate stay',
              'Rooftop restaurant table',
              'Sightseeing & permits',
              'Other',
            ].map((topic) => (
              <option key={topic}>{topic}</option>
            ))}
          </select>
          <label htmlFor="f-topic">Enquiry type</label>
        </div>
        <div className="field full">
          <input id="f-dates" name="dates" placeholder=" " value={values.dates} onChange={change} />
          <label htmlFor="f-dates">Travel dates (optional)</label>
        </div>
        <div className={`field full${errors.message ? ' err' : ''}`}>
          <textarea
            id="f-msg"
            name="message"
            placeholder=" "
            required
            value={values.message}
            onChange={change}
          />
          <label htmlFor="f-msg">Your message *</label>
        </div>
        <label className={`check full${errors.consent ? ' err' : ''}`}>
          <input
            type="checkbox"
            name="consent"
            required
            checked={values.consent}
            onChange={change}
          />{' '}
          <span>I agree to the <a href="#privacy">Privacy Policy</a> and consent to being contacted about my enquiry.</span>
        </label>
        <div className="full">
          <button className="btn" type="submit">
            Send Enquiry {I.send}
          </button>
        </div>
      </form>
      <div className={`toast${toast ? ' show' : ''}`} role="status">
        {toast && (
          <>
            {I.check}
            <span>{toast}</span>
          </>
        )}
      </div>
    </>
  );
}
