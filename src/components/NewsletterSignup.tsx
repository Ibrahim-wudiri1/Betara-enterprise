import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, Mail } from 'lucide-react';
import { db, handleFirestoreError, OperationType, SCHEMA_LIMITS } from '../lib/firebase';

interface NewsletterSignupProps {
  source: 'footer' | 'blog';
  dark?: boolean;
}

export function NewsletterSignup({ source, dark = false }: NewsletterSignupProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedName = name.trim();

    if (
      !trimmedEmail ||
      trimmedEmail.length < SCHEMA_LIMITS.EMAIL_MIN ||
      trimmedEmail.length > SCHEMA_LIMITS.EMAIL_MAX ||
      !SCHEMA_LIMITS.EMAIL_REGEX.test(trimmedEmail)
    ) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    if (trimmedName.length > SCHEMA_LIMITS.NAME_MAX) {
      setStatus('error');
      setFeedback(`Name must be ${SCHEMA_LIMITS.NAME_MAX} characters or fewer.`);
      return;
    }

    setSubmitting(true);
    setStatus('idle');
    setFeedback('');

    const payload: Record<string, unknown> = {
      email: trimmedEmail,
      source,
      subscribedAt: serverTimestamp(),
    };
    if (trimmedName.length > 0) {
      payload.name = trimmedName;
    }

    try {
      await addDoc(collection(db, 'newsletter_subscribers'), payload);
      setStatus('success');
      setFeedback(
        'Subscribed. You will receive harvest updates, feed stock notices, and company milestones.'
      );
      setEmail('');
      setName('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.toLowerCase().includes('permission')) {
        handleFirestoreError(err, OperationType.CREATE, 'newsletter_subscribers');
      }
      setStatus('error');
      setFeedback('Could not save subscription right now. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (status === 'success') {
    return (
      <div
        className={`rounded-xl p-5 border flex items-start gap-3 ${
          dark
            ? 'bg-white/10 border-white/15 text-white'
            : 'bg-[#0D5C2E]/5 border-[#0D5C2E]/20 text-[#1E2923]'
        }`}
        role="status"
      >
        <CheckCircle2
          className={`w-5 h-5 shrink-0 mt-0.5 ${dark ? 'text-[#E5A00D]' : 'text-[#0D5C2E]'}`}
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p className="text-sm font-semibold">Subscription confirmed</p>
          <p className={`text-sm ${dark ? 'text-white/80' : 'text-[#526058]'}`}>{feedback}</p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className={`text-xs font-medium underline underline-offset-4 pt-1 cursor-pointer ${
              dark ? 'text-[#E5A00D]' : 'text-[#0D5C2E]'
            }`}
          >
            Subscribe another address
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={`nl-name-${source}`} className="sr-only">
            Your name (optional)
          </label>
          <input
            id={`nl-name-${source}`}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={SCHEMA_LIMITS.NAME_MAX}
            placeholder="Your name (optional)"
            className={`w-full px-3.5 py-2.5 text-sm rounded-lg border transition-colors focus:outline-none focus:ring-2 ${
              dark
                ? 'bg-white/10 border-white/20 text-white placeholder:text-white/55 focus:ring-[#E5A00D] focus:border-[#E5A00D]'
                : 'bg-white border-[#E4E0D5] text-[#1E2923] placeholder:text-[#526058]/70 focus:ring-[#0D5C2E]/30 focus:border-[#0D5C2E]'
            }`}
          />
        </div>
        <div>
          <label htmlFor={`nl-email-${source}`} className="sr-only">
            Email address
          </label>
          <input
            id={`nl-email-${source}`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            maxLength={SCHEMA_LIMITS.EMAIL_MAX}
            placeholder="Enter your email address"
            className={`w-full px-3.5 py-2.5 text-sm rounded-lg border transition-colors focus:outline-none focus:ring-2 ${
              dark
                ? 'bg-white/10 border-white/20 text-white placeholder:text-white/55 focus:ring-[#E5A00D] focus:border-[#E5A00D]'
                : 'bg-white border-[#E4E0D5] text-[#1E2923] placeholder:text-[#526058]/70 focus:ring-[#0D5C2E]/30 focus:border-[#0D5C2E]'
            }`}
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <button
          type="submit"
          disabled={submitting}
          className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer disabled:opacity-60 ${
            dark
              ? 'bg-[#E5A00D] text-[#111C16] hover:bg-[#f0b12b]'
              : 'bg-[#0D5C2E] text-white hover:bg-[#094220]'
          }`}
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          <span>{submitting ? 'Subscribing...' : 'Subscribe to Updates'}</span>
        </button>

        {status === 'error' && (
          <p
            className={`text-xs font-medium ${dark ? 'text-[#FDE68A]' : 'text-red-700'}`}
            role="alert"
          >
            {feedback}
          </p>
        )}
      </div>
    </form>
  );
}
