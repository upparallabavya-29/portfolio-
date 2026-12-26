import { useState } from 'react';
import { FiCheck, FiCopy } from 'react-icons/fi';
import Section from './Section';
import { profile } from '../data/portfolio';

const emptyForm = { name: '', email: '', subject: '', message: '' };

function CopyButton({ text, label }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Could not copy to clipboard:', error);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `${label} copied` : `Copy ${label.toLowerCase()}`}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md transition-colors hover:text-paper"
    >
      {copied ? <FiCheck className="text-accent" /> : <FiCopy />}
    </button>
  );
}

function Field({ label, name, error, as: Input = 'input', ...props }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-paper">
        {label}
      </label>
      <Input
        id={name}
        name={name}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`mt-2 block w-full rounded-md border bg-surface px-4 py-3 text-base text-paper transition-colors hover:border-paper ${
          error ? 'border-danger' : 'border-control'
        }`}
        {...props}
      />
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Enter your name';
    if (!formData.email.trim()) {
      nextErrors.email = 'Enter your email';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      nextErrors.email = 'Enter a valid email, like name@example.com';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Enter a subject';
    if (!formData.message.trim()) nextErrors.message = 'Enter a message';

    setErrors(nextErrors);
    return Object.keys(nextErrors);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitSuccess(false);

    const invalidFields = validateForm();
    if (invalidFields.length > 0) {
      form.elements[invalidFields[0]].focus();
      return;
    }

    setIsSubmitting(true);

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
      if (!accessKey) {
        throw new Error('VITE_WEB3FORMS_ACCESS_KEY is not set, so the message cannot be delivered.');
      }

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          ...formData,
          from_name: formData.name,
          // Honeypot: people never see this field, so only bots tick it
          botcheck: form.elements.botcheck.checked,
        }),
      });

      const data = await response.json();
      if (!data.success) {
        throw new Error(data.message || 'Web3Forms rejected the message.');
      }

      setSubmitSuccess(true);
      setFormData(emptyForm);
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setErrors({ submit: true });
    } finally {
      setIsSubmitting(false);
    }
  };

  const field = (name) => ({ name, value: formData[name], error: errors[name], onChange: handleChange });

  return (
    <Section
      id="contact"
      title="Contact"
      intro="Have a role, an internship or a project in mind? Send a message or email me directly."
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <dl className="space-y-5 lg:col-span-5">
          <div>
            <dt className="text-sm">Email</dt>
            <dd className="flex items-center gap-1">
              <a href={`mailto:${profile.email}`} className="text-link min-w-0 text-base [overflow-wrap:anywhere] sm:text-lg">
                {profile.email}
              </a>
              <CopyButton text={profile.email} label="Email" />
            </dd>
          </div>
          <div>
            <dt className="text-sm">Phone</dt>
            <dd className="flex items-center gap-1">
              <a href={`tel:+91${profile.phone}`} className="text-link text-lg">
                {profile.phone}
              </a>
              <CopyButton text={profile.phone} label="Phone number" />
            </dd>
          </div>
          <div>
            <dt className="text-sm">Location</dt>
            <dd className="mt-1 text-lg text-paper">{profile.location}</dd>
          </div>
        </dl>

        <form onSubmit={handleSubmit} noValidate className="space-y-6 lg:col-span-7">
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Your name" type="text" autoComplete="name" {...field('name')} />
            <Field label="Your email" type="email" autoComplete="email" {...field('email')} />
          </div>
          <Field label="Subject" type="text" {...field('subject')} />
          <Field label="Message" as="textarea" rows="6" {...field('message')} />

          {submitSuccess && (
            <p role="status" className="rounded-md border border-accent px-4 py-3 text-paper">
              Your message was sent. Thank you.
            </p>
          )}

          {errors.submit && (
            <p role="alert" className="rounded-md border border-danger px-4 py-3 text-paper">
              Your message was not sent. Please email me directly at{' '}
              <a href={`mailto:${profile.email}`} className="text-link">
                {profile.email}
              </a>
              .
            </p>
          )}

          <button type="submit" disabled={isSubmitting} className="button button-primary w-full sm:w-auto disabled:opacity-60">
            {isSubmitting ? 'Sending…' : 'Send message'}
          </button>
        </form>
      </div>
    </Section>
  );
}
