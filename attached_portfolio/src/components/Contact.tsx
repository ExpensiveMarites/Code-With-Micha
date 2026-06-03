import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Github, Linkedin, Mail, Twitter, ChevronRight, Terminal, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [transmissionSuccess, setTransmissionSuccess] = useState(false);
  const [transmissionStep, setTransmissionStep] = useState(0);

  const steps = [
    'ENCRYPTING MASS SYSTEM PAYLOAD...',
    'PINGING SATELLITE TELEMETRY BEACON...',
    'UPLOADING BUFFER ARRAYS [0x8C]...',
    'TRANSMISSION ACCEPTED IN REMOTE COMPILER.'
  ];

  const handleTransmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsTransmitting(true);
    setTransmissionStep(0);

    // Progression loop simulating telemetry transmission logs
    const interval = setInterval(() => {
      setTransmissionStep((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(interval);
          setTimeout(() => {
            setIsTransmitting(false);
            setTransmissionSuccess(true);
            setFormData({ name: '', email: '', message: '' });
          }, 600);
          return steps.length - 1;
        }
        return prev + 1;
      });
    }, 900);
  };

  return (
    <section id="contact" className="relative py-28 px-4 md:px-8 bg-[#020205] overflow-hidden bg-mesh-grid">
      
      {/* Laser grids / gradient nodes */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="absolute bottom-0 right-10 w-[400px] h-[400px] bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Asymmetric Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="font-mono text-xs text-cyan-400 tracking-[0.3em] uppercase block mb-3">// PORTAL ENCRYPTION CHANNELS</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              Establish <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 text-glow-cyan">Telematic Connection</span>
            </h2>
          </div>
          <div className="max-w-md text-gray-400 text-sm leading-relaxed font-mono md:text-right">
            Have a project or recruitment brief? Transmit the physical package below. Fully secured with modern key algorithms.
          </div>
        </div>

        {/* 2-Column Mesh Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Telemetry logs details & floating socials */}
          <div className="lg:col-span-4 space-y-8 text-left">
            
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
              <span className="font-mono text-[10px] text-cyan-400 block uppercase mb-4 font-bold">// ENCRYPTED DIRECT HUBS</span>
              
              <div className="space-y-4 text-xs font-mono">
                <div className="flex items-center gap-3 py-1 hover:text-cyan-300 transition-colors">
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <a href="mailto:michatamado28@gmail.com" className="text-gray-300 leading-none">
                    michatamado28@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3 py-1">
                  <span className="text-cyan-400">STATUS:</span>
                  <span className="text-[#10b981] flex items-center gap-1.5 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> OPEN FOR INQUIRIES
                  </span>
                </div>
              </div>
            </div>

            {/* Futuristic Magnetic Floating social bar */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
              <span className="font-mono text-[10px] text-cyan-400 block uppercase mb-4 font-bold">// SECURED SIGNALS</span>
              
              <div className="flex gap-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/5 border border-white/10 hover:border-cyan-400 rounded-xl text-gray-400 hover:text-white transition-all duration-300 transform hover:-translate-y-1 shadow-md"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/5 border border-white/10 hover:border-cyan-400 rounded-xl text-gray-400 hover:text-white transition-all duration-300 transform hover:-translate-y-1 shadow-md"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/5 border border-white/10 hover:border-cyan-400 rounded-xl text-gray-400 hover:text-white transition-all duration-300 transform hover:-translate-y-1 shadow-md"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Side: Interactive transmission form */}
          <div className="lg:col-span-8 bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl backdrop-blur-md relative overflow-hidden shadow-2xl">
            
            {/* Holographic light accent vertical line on boundary */}
            <div className="absolute top-0 left-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500/40 via-cyan-400/10 to-transparent" />

            <AnimatePresence mode="wait">
              
              {/* Submission State 1: TRANSMITTING DIALOGUE */}
              {isTransmitting ? (
                <motion.div
                  key="transmitting"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  className="py-16 flex flex-col items-center justify-center text-center font-mono min-h-[350px]"
                >
                  <div className="relative w-16 h-16 mb-8 flex items-center justify-center">
                    {/* Ring animation */}
                    <span className="absolute inset-0 border-2 border-dashed border-cyan-400 rounded-full animate-spin" />
                    <Terminal className="w-6 h-6 text-cyan-400 animate-pulse" />
                  </div>

                  <h4 className="text-white text-base tracking-widest uppercase mb-4 font-bold animate-pulse">
                    TRANSMITTING PAYLOAD DATA PACKETS
                  </h4>

                  {/* Log stream sequence */}
                  <div className="p-4 bg-[#020205] border border-white/10 rounded-xl max-w-md w-full text-xs text-left text-cyan-300 space-y-1.5 font-mono">
                    {steps.slice(0, transmissionStep + 1).map((step, idx) => (
                      <p key={idx} className="flex items-center gap-2">
                        <span className="text-purple-500 font-bold">&gt;&gt;</span>
                        <span className={idx === transmissionStep ? 'text-white font-bold' : 'opacity-60'}>
                          {step}
                        </span>
                      </p>
                    ))}
                  </div>
                </motion.div>
              ) 
              
              // Submission State 2: SUCCESS DIALOGUE
              : transmissionSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-16 flex flex-col items-center justify-center text-center font-mono min-h-[350px]"
                >
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full mb-6">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>

                  <h3 className="text-white text-xl font-display font-bold uppercase tracking-wider mb-2">
                    TELEMETRY HIGH-LINK SECURED!
                  </h3>
                  <p className="text-gray-400 text-xs max-w-md leading-normal mb-8">
                    Your message package was successfully routed across our live server ports. I will formulate a tactical response script shortly.
                  </p>

                  <button
                    onClick={() => setTransmissionSuccess(false)}
                    className="px-6 py-2 border border-purple-500/30 hover:border-cyan-400 text-purple-300 hover:text-white rounded-xl text-xs uppercase font-bold tracking-widest transition-all cursor-pointer"
                  >
                    SEND ANOTHER TRANSACTION
                  </button>
                </motion.div>
              ) 
              
              // Standard View: INPUT CHANNELS FORM
              : (
                <motion.form
                  key="form"
                  onSubmit={handleTransmit}
                  className="space-y-6 text-left"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name input */}
                    <div className="space-y-2">
                       <label className="font-mono text-[10px] text-gray-500 uppercase block tracking-wider font-bold">
                        Sender Identity [Required]
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full bg-[#020205] border border-white/10 focus:border-cyan-400 text-white placeholder-gray-600 text-xs font-mono rounded-xl px-4 py-3.5 outline-none transition-all"
                      />
                    </div>

                    {/* Email input */}
                    <div className="space-y-2">
                      <label className="font-mono text-[10px] text-gray-500 uppercase block tracking-wider font-bold">
                        Secure Return Signal [Required]
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="sender@domain.com"
                        className="w-full bg-[#020205] border border-white/10 focus:border-cyan-400 text-white placeholder-gray-600 text-xs font-mono rounded-xl px-4 py-3.5 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Message input */}
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-gray-500 uppercase block tracking-wider font-bold">
                      Payload Metadata Brief [Message Content]
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Type your design objectives, timelines, or role proposal..."
                      className="w-full bg-[#020205] border border-white/10 focus:border-cyan-400 text-white placeholder-gray-600 text-xs font-mono rounded-xl p-4 outline-none resize-none transition-all"
                    />
                  </div>

                  {/* Submission Button */}
                  <button
                    type="submit"
                    className="relative w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-mono text-xs font-extrabold tracking-widest rounded-xl transition-all hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>TRANSMIT PAYLOAD FILE PACK</span>
                  </button>
                </motion.form>
              )}

            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
