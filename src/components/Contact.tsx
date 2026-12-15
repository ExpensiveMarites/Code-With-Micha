import { useState } from 'react';
import { Check, Copy, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Avatar from './Avatar';

const MAILTO = `mailto:${PROFILE.email}?subject=${encodeURIComponent('Hello from your portfolio')}`;

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy this email address', PROFILE.email);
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
          <p className="mt-0.5 text-sm text-mist">{PROFILE.available}</p>
        </div>
      </header>

      <div className="space-y-3 p-5">
        <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-line px-4 py-3">
          Hiring a full-stack developer, or need a website or web app built? Tell me what you need.
        </p>
        <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-line px-4 py-3">
          Email me at <strong className="inline-block">{PROFILE.email}</strong>
        </p>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
          <a href={MAILTO} className="btn btn-gold">
            <Mail className="h-4 w-4" /> Email me
          </a>
          <button type="button" onClick={copy} className="btn btn-line">
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</span>
          </button>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-line">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
