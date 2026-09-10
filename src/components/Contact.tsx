import { type FormEvent, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  GitBranch,
  Link,
  Mail,
  Send,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [transmissionSuccess, setTransmissionSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleTransmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage("Please complete all required fields.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch(
        "https://hooks.zapier.com/hooks/catch/28702908/4hhwmm2/",
        {
          method: "POST",
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: formData.message,
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to send message.");
      }

      setTransmissionSuccess(true);

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("CONTACT FORM ERROR:", error);
      setErrorMessage("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#020205] px-4 py-28 md:px-8"
    >
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="absolute bottom-0 right-10 h-[400px] w-[400px] rounded-full bg-purple-500/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-3 block font-mono text-xs uppercase tracking-[0.3em] text-cyan-400">
              // Contact
            </span>
            <h2 className="text-3xl font-display font-bold tracking-tight text-white sm:text-5xl">
              Let&apos;s build
              <span className="ml-3 bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                something memorable
              </span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-8 text-slate-400 md:text-right">
            I&apos;m open to full-time, freelance, and collaboration
            opportunities. If you want thoughtful development and a polished
            product experience, I&apos;d love to connect.
          </p>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur-md">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-cyan-300">
                Primary channels
              </p>
              <div className="space-y-3 text-sm text-slate-300">
                <a
                  href="mailto:michatamado28@gmail.com"
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#07111d]/70 px-4 py-3 transition-all duration-300 hover:border-cyan-400/40 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-cyan-300" />
                  <span>michatamado28@gmail.com</span>
                </a>

                <a
                  href="/michaela-resume.pdf"
                  download="michaela-resume.pdf"
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#07111d]/70 px-4 py-3 transition-all duration-300 hover:border-cyan-400/40 hover:text-white"
                >
                  <Download className="h-4 w-4 text-cyan-300" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur-md">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-cyan-300">
                Social links
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/ExpensiveMarites"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#07111d]/70 px-4 py-3 text-sm text-slate-300 transition-all duration-300 hover:border-cyan-400/40 hover:text-white"
                >
                  <GitBranch className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/micha-tamado-6481522b9/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#07111d]/70 px-4 py-3 text-sm text-slate-300 transition-all duration-300 hover:border-cyan-400/40 hover:text-white"
                >
                  <Link className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_0_45px_rgba(34,211,238,0.08)] backdrop-blur-md md:p-8 lg:col-span-8">
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500/40 via-cyan-400/10 to-transparent" />

            <AnimatePresence mode="wait">
              {transmissionSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[360px] flex-col items-center justify-center text-center"
                >
                  <div className="mb-6 rounded-full border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-400">
                    <CheckCircle2 className="h-12 w-12" />
                  </div>
                  <h3 className="mb-3 text-2xl font-semibold text-white">
                    Thanks for reaching out
                  </h3>
                  <p className="mb-8 max-w-md text-sm leading-8 text-slate-400">
                    Your message is on its way. I&apos;ll respond as soon as I
                    can and would be happy to talk through a project or role.
                  </p>
                  <button
                    onClick={() => setTransmissionSuccess(false)}
                    className="rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-cyan-400"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleTransmit}
                  className="space-y-6 text-left"
                >
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-500">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Your full name"
                        className="w-full rounded-2xl border border-white/10 bg-[#020205] px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-600 focus:border-cyan-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-500">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="you@company.com"
                        className="w-full rounded-2xl border border-white/10 bg-[#020205] px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-600 focus:border-cyan-400"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-500">
                      Message
                    </label>
                    <textarea
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tell me about the role, the product, or the kind of experience you want to build."
                      className="w-full resize-none rounded-2xl border border-white/10 bg-[#020205] px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-600 focus:border-cyan-400"
                    />
                  </div>
                  {errorMessage && (
                    <p className="text-sm text-red-400">{errorMessage}</p>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.35)]"
                  >
                    <Send className="h-4 w-4" />
                    {isSubmitting ? "Sending..." : "Send Message"}
                    <ArrowRight className="h-4 w-4" />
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
