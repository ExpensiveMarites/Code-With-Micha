import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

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
    <footer id="contact" aria-labelledby="contact-title" className="relative z-10 bg-white">
      <div className="contact-panel rounded-t-[2rem] bg-emerald text-white md:rounded-t-[3rem]">
        <div className="mx-auto max-w-[76rem] px-5 pb-8 pt-16 md:px-10 md:pt-28">
          <h2 id="contact-title" className="max-w-[40rem] text-[clamp(1.9rem,4.2vw,3.4rem)] font-semibold leading-[1.08] tracking-tight">
            Hiring, or need a web app built?
          </h2>
          <p className="mt-4 text-lg text-mist">{PROFILE.available}. Tell me what you need.</p>
          <p className="mt-8 text-lg font-semibold">{PROFILE.email}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={MAILTO} className="btn bg-gold text-ink hover:bg-gold-light">
              <Mail className="h-4 w-4" /> Email me
            </a>
            <button type="button" onClick={copy} className="btn border border-white/50 hover:bg-white/10">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</span>
            </button>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="btn border border-white/50 hover:bg-white/10">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn border border-white/50 hover:bg-white/10">
              <Github className="h-4 w-4" /> GitHub
            </a>
          </div>
          <p className="mt-16 border-t border-white/25 pt-6 text-sm text-mist">
            © {new Date().getFullYear()} {PROFILE.name}, {PROFILE.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
