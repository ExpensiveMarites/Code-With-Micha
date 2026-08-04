import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitBranch, Link, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Why Hire Me', href: '#why-hire', id: 'why-hire' },
  { label: 'Contact', href: '#contact', id: 'contact' }
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPos = window.scrollY + 250;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className={`fixed left-0 right-0 top-0 z-40 px-4 py-4 transition-all duration-300 md:px-8 ${isScrolled ? 'top-2' : 'top-0'}`}
      >
        <div className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-6 py-2.5 transition-all duration-300 ${isScrolled ? 'border border-white/10 bg-white/5 shadow-[0_4px_30px_rgba(34,211,238,0.15)] backdrop-blur-md' : 'border border-transparent bg-transparent'}`}>
          <a href="#hero" onClick={(e) => handleNavClick(e, 'hero')} className="group flex items-center gap-3.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-cyan-500 to-indigo-600 shadow-[0_0_20px_rgba(34,211,238,0.35)] transition-all duration-300 group-hover:scale-110">
              <span className="text-sm font-black tracking-tight text-white">M</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-base font-bold tracking-tight text-white">Code With Micha</span>
            </div>
          </a>

          <nav className="hidden items-center gap-1.5 font-mono text-xs md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative rounded-full px-3.5 py-1.5 transition-colors ${activeSection === item.id ? 'text-cyan-300' : 'text-slate-400 hover:text-white'}`}
              >
                {activeSection === item.id && (
                  <motion.span
                    layoutId="activeNavBG"
                    className="absolute inset-0 -z-10 rounded-full border border-purple-500/30 bg-purple-500/15 shadow-[0_0_15px_rgba(168,85,247,0.2)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a href="https://github.com/ExpensiveMarites" target="_blank" rel="noopener noreferrer" className="rounded-full p-1.5 text-slate-400 transition-colors hover:text-white">
              <GitBranch className="h-[1.125rem] w-[1.125rem]" />
            </a>
            <a href="https://www.linkedin.com/in/micha-tamado-6481522b9/" target="_blank" rel="noopener noreferrer" className="rounded-full p-1.5 text-slate-400 transition-colors hover:text-white">
              <Link className="h-[1.125rem] w-[1.125rem]" />
            </a>
            <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="rounded-full border border-white/10 bg-white/5 px-6 py-2 text-[10px] font-bold uppercase tracking-widest text-white transition-all duration-300 hover:border-white/20 hover:bg-white/20">
              Let&apos;s Build
            </a>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="rounded-lg border border-white/10 p-1 text-white hover:bg-white/5 md:hidden">
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} className="fixed left-4 right-4 top-20 z-40 overflow-hidden rounded-2xl border border-purple-500/20 bg-[#09051c]/95 shadow-2xl backdrop-blur-2xl md:hidden">
            <div className="flex flex-col gap-4 p-6">
              {NAV_ITEMS.map((item) => (
                <a key={item.id} href={item.href} onClick={(e) => handleNavClick(e, item.id)} className={`flex items-center justify-between border-b border-white/[0.04] py-2 text-sm font-mono tracking-wide ${activeSection === item.id ? 'font-bold text-cyan-400' : 'text-slate-300'}`}>
                  <span>{item.label}</span>
                  <span className="text-[10px] font-normal text-purple-400">[{item.id.toUpperCase()}]</span>
                </a>
              ))}
              <div className="mt-4 flex items-center justify-between">
                <div className="flex gap-4">
                  <a href="https://github.com/ExpensiveMarites" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-400 hover:text-white">GitHub</a>
                  <a href="https://www.linkedin.com/in/micha-tamado-6481522b9/" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-400 hover:text-white">LinkedIn</a>
                </div>
                <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="rounded-lg bg-purple-600 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white hover:bg-purple-500">
                  Get in Touch
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
