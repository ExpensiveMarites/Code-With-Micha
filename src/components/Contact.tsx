import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, GitBranch, Link, Mail, MessageCircle, Terminal, CheckCircle2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  // const [isTransmitting, setIsTransmitting] = useState(false);
  const [transmissionSuccess, setTransmissionSuccess] = useState(false);
  const [transmissionStep, setTransmissionStep] = useState(0);

  const formRef = useRef();
  

  const handleTransmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) return;

    emailjs.send(
      "service_7mqomll",
      "template_z5vwcee",
      {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
      },
      "UM28nH_IFe1rOPP62"
    )
    .then((result) => {
      console.log("SUCCESS:", result.text);
      setTransmissionSuccess(true);
      setFormData({ name: "", email: "", message: "" });
    })
    .catch((error) => {
      console.error("EMAILJS ERROR:", error);
      alert(error?.text || "Failed to send message");
    });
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
            <span className="font-mono text-xs text-cyan-400 tracking-[0.3em] uppercase block mb-3">CONTACT</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              Let's Build  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 text-glow-cyan">Something Together</span>
            </h2>
          </div>
          <div className="max-w-md text-gray-400 text-sm leading-relaxed font-mono md:text-right">
             I'm open to internships, freelance work, and full-time opportunities.
              Feel free to reach out if you'd like to discuss a project or collaboration.
          </div>
        </div>

        {/* 2-Column Mesh Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Telemetry logs details & floating socials */}
          <div className="lg:col-span-4 space-y-8 text-left">
            
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
              <span className="font-mono text-[10px] text-cyan-400 block uppercase mb-4 font-bold">Contact Information</span>
              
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
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Available for opportunities
                  </span>
                </div>
              </div>
            </div>

            {/* Futuristic Magnetic Floating social bar */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
              <span className="font-mono text-[10px] text-cyan-400 block uppercase mb-4 font-bold">// SECURED SIGNALS</span>
              
              <div className="flex gap-4">
                <a
                  href="https://github.com/ExpensiveMarites"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/5 border border-white/10 hover:border-cyan-400 rounded-xl text-gray-400 hover:text-white transition-all duration-300 transform hover:-translate-y-1 shadow-md"
                >
                  <GitBranch className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/micha-tamado-6481522b9/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/5 border border-white/10 hover:border-cyan-400 rounded-xl text-gray-400 hover:text-white transition-all duration-300 transform hover:-translate-y-1 shadow-md"
                >
                  <Link className="w-5 h-5" />
                </a>
                {/* <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/5 border border-white/10 hover:border-cyan-400 rounded-xl text-gray-400 hover:text-white transition-all duration-300 transform hover:-translate-y-1 shadow-md"
                >
                  <MessageCircle className="w-5 h-5" />
                </a> */}
              </div>
            </div>

          </div>

          {/* Right Side: Interactive transmission form */}
          <div className="lg:col-span-8 bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl backdrop-blur-md relative overflow-hidden shadow-2xl">
            
            {/* Holographic light accent vertical line on boundary */}
            <div className="absolute top-0 left-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500/40 via-cyan-400/10 to-transparent" />

            <AnimatePresence mode="wait">
              
              {/* Submission State 1: TRANSMITTING DIALOGUE */}
              {transmissionSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-16 flex flex-col items-center justify-center text-center min-h-[350px]"
                >
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full mb-6">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>

                  <h3 className="text-white text-2xl font-bold mb-3">
                    Thank You for Reaching Out!
                  </h3>

                  <p className="text-gray-400 max-w-md leading-relaxed mb-8">
                    Your message has been received successfully. I will get back to you as soon as possible.
                  </p>

                  <button
                    onClick={() => setTransmissionSuccess(false)}
                    className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black rounded-xl font-semibold transition-all"
                  >
                    Send Another Message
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
                        Full Name [Required]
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
                        Email Address [Required]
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
                      Message [Message Content]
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
                    <span>SEND MESSAGE</span>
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
