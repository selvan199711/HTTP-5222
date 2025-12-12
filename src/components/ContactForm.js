import { useState } from 'react';
import { submitContactMessage } from '../services/api';

const initialForm = {
  name: '',
  email: '',
  message: '',
};

const ContactForm = () => {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (evt) => {
    const { name, value } = evt.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus('Please complete all fields.');
      return;
    }
    try {
      setSubmitting(true);
      setStatus('');
      await submitContactMessage(form);
      setForm(initialForm);
      setStatus('Message sent successfully.');
    } catch (err) {
      setStatus('Unable to reach the API. Try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          placeholder="Jane Doe"
        />
      </label>
      <label>
        Email
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@email.com"
        />
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows="4"
          value={form.message}
          onChange={handleChange}
          placeholder="Let me know about your project..."
        />
      </label>
      <button className="btn primary" type="submit" disabled={submitting}>
        {submitting ? 'Sending...' : 'Send Message'}
      </button>
      {status && <p className="form-status">{status}</p>}
    </form>
  );
};

export default ContactForm;
