import { type FormEvent, useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Avatar from './Avatar';

const EMPTY = { name: '', email: '', message: '', company: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [sentMessage, setSentMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error(`The server returned ${response.status}`);
      setSentMessage(form.message);
      setForm(EMPTY);
      setStatus('sent');
    } catch (error) {
      console.error('Contact form error:', error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="card !rounded-none sm:!rounded-2xl">
      <header className="flex items-center gap-3 bg-forest-800 px-5 py-4 text-white">
        <Avatar />
        <div className="leading-tight">
          <h2 id="contact-title" className="font-display text-xl font-bold">
            Message Micha
          </h2>
          <a href={`mailto:${PROFILE.email}`} className="mt-0.5 flex items-center gap-1.5 break-all text-sm text-mist hover:underline">
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> {PROFILE.email}
          </a>
        </div>
      </header>

      <div className="space-y-4 p-5">
        <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-line px-4 py-3">
          Hiring a full-stack developer, or need a website, web app or automation built? Tell me what you need.
        </p>

        {status === 'sent' ? (
          <div role="status" className="space-y-4">
            <p className="ml-auto w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-tr-sm bg-forest-800 px-4 py-3 text-white">{sentMessage}</p>
            <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-line px-4 py-3">Message sent. Thanks for reaching out! I&apos;ll reply by email as soon as I can.</p>
            <button type="button" onClick={() => setStatus('idle')} className="btn btn-line">
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4 pt-1">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5 font-semibold">
                <span>Name</span>
                <input className="field" type="text" autoComplete="name" maxLength={100} required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>
              <label className="block space-y-1.5 font-semibold">
                <span>Email</span>
                <input className="field" type="email" autoComplete="email" maxLength={200} required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </label>
            </div>
            <label className="block space-y-1.5 font-semibold">
              <span>Message</span>
              <textarea className="field resize-y" rows={4} maxLength={5000} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </label>
            {/* Hidden from people. Bots fill it in, and the server ignores those messages. */}
            <div className="hidden" aria-hidden="true">
              <input type="text" name="company" tabIndex={-1} autoComplete="off" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            </div>
            {status === 'error' && (
              <p role="alert" className="font-semibold">
                Your message didn&apos;t send. Please try again, or email me at {PROFILE.email}.
              </p>
            )}
            <button type="submit" disabled={status === 'sending'} className="btn btn-gold w-full sm:w-auto">
              <Send className="h-4 w-4" /> {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
