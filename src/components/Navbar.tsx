import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Cpu, GitBranch, Link } from 'lucide-react';

// const NAV_ITEMS = [
//   { label: 'System', href: '#hero', id: 'hero' },
//   { label: 'Origin', href: '#about', id: 'about' },
//   { label: 'Constellations', href: '#skills', id: 'skills' },
//   { label: 'Releases', href: '#projects', id: 'projects' },
//   { label: 'Pathway', href: '#experience', id: 'experience' },
//   { label: 'Why Me', href: '#why-hire', id: 'why-hire' },
//   { label: 'Terminal', href: '#contact', id: 'contact' }
// ];

const NAV_ITEMS = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#experience', id: 'experience' },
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

      // Simple active section check based on position
      const scrollPos = window.scrollY + 250;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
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
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-4 md:px-8 py-4 ${
          isScrolled ? 'top-2' : 'top-0'
        }`}
      >
        <div 
          className={`max-w-6xl mx-auto rounded-full transition-all duration-300 px-6 py-2.5 flex items-center justify-between ${
            isScrolled 
              ? 'bg-white/5 border border-white/10 backdrop-blur-md shadow-[0_4px_30px_rgba(34,211,238,0.15)]' 
              : 'bg-transparent border border-transparent'
          }`}
        >
          {/* Logo / Title */}
          <a 
            href="#hero" 
            onClick={(e) => handleNavClick(e, 'hero')}
            className="flex items-center gap-3.5 group cursor-pointer"
          >
           <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 via-cyan-500 to-indigo-600 flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.35)] transition-all duration-300 group-hover:scale-110">
            <span className="font-black text-white text-sm tracking-tight">
              M
            </span>
          </div>

          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-white text-base tracking-tight">
              MJR<span className="text-cyan-400">.dev</span>
            </span>
          </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-1.5 font-mono text-xs">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative px-3.5 py-1.5 rounded-full transition-colors cursor-pointer ${
                  activeSection === item.id 
                    ? 'text-cyan-300' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {/* Visual Glow Underlay */}
                {activeSection === item.id && (
                  <motion.span
                    layoutId="activeNavBG"
                    className="absolute inset-0 bg-purple-500/15 border border-purple-500/30 rounded-full -z-10 shadow-[0_0_15px_rgba(168,85,247,0.2)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </a>
            ))}
          </nav>

          {/* Action / Socials */}
          <div className="hidden md:flex items-center gap-3">
            <a 
              href="https://github.com/ExpensiveMarites" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-400 hover:text-white p-1.5 transition-colors"
            >
              <GitBranch className="w-[1.125rem] h-[1.125rem]" />
            </a>
            <a 
              href="https://www.linkedin.com/in/micha-tamado-6481522b9/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-400 hover:text-white p-1.5 transition-colors"
            >
              <Link className="w-[1.125rem] h-[1.125rem]" />
            </a>
            <a 
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="px-6 py-2 bg-white/5 border border-white/10 backdrop-blur-md rounded-full text-[10px] font-bold tracking-widest hover:bg-white/20 hover:border-white/20 transition-all text-white uppercase"
            >
              LET'S BUILD
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-1 hover:bg-white/5 rounded-lg border border-white/10"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-4 right-4 z-40 bg-[#09051c]/95 backdrop-blur-2xl border border-purple-500/20 rounded-2xl md:hidden overflow-hidden shadow-2xl"
          >
            <div className="p-6 flex flex-col gap-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`text-sm font-mono tracking-wide py-2 border-b border-white/[0.04] flex justify-between items-center ${
                    activeSection === item.id ? 'text-cyan-400 font-bold' : 'text-gray-300'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[10px] text-purple-400 font-normal">[{item.id.toUpperCase()}]</span>
                </a>
              ))}
              <div className="flex justify-between items-center mt-4">
                <div className="flex gap-4">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm">
                    Github
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm">
                    Linkedin
                  </a>
                </div>
                <a 
                  href="#contact"
                  onClick={(e) => handleNavClick(e, 'contact')}
                  className="bg-purple-600 hover:bg-purple-500 text-white font-mono text-[11px] font-bold tracking-wider px-3.5 py-1.5 rounded-lg"
                >
                  GET IN TOUCH
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
