import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { useState, useEffect } from 'react';
import {
  Mail,
  MapPin,
  Phone,
  Linkedin,
  Github,
  Instagram,
  Send,
  Check,
  Copy,
  MessageCircle,
  Globe,
} from 'lucide-react';
import { toast } from 'sonner';
import emailjs from '@emailjs/browser';
import { PROFILE } from '../data/portfolio';

export function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    emailjs.init('X2BEtB62vlJ_y556C');
  }, []);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    toast.success('Email copied to clipboard!');
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = await emailjs.send('service_2xnav3n', 'template_txdw1hb', {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_name: PROFILE.name,
      });

      if (result.status === 200) {
        toast.success("Message transmitted! I'll get back to you within 24 hours.");
        setFormData({ name: '', email: '', message: '' });
      } else {
        toast.error(`Something went wrong. Please email directly at ${PROFILE.email}`);
      }
    } catch (error) {
      console.error('EmailJS Error:', error);
      toast.error('Failed to send message. Please reach out via email directly.');
    } finally {
      setIsLoading(false);
    }
  };

  const contactCards = [
    {
      icon: Mail,
      label: 'Direct Email',
      value: PROFILE.email,
      link: `mailto:${PROFILE.email}`,
      isEmail: true,
    },
    {
      icon: Phone,
      label: 'Phone / WhatsApp',
      value: PROFILE.phone,
      link: PROFILE.phoneHref,
      isEmail: false,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: PROFILE.location,
      link: '#contact',
      isEmail: false,
    },
  ];

  const socialLinks = [
    { icon: Linkedin, link: PROFILE.linkedin, label: 'LinkedIn Profile' },
    { icon: Github, link: PROFILE.github, label: 'GitHub Profile' },
    { icon: Instagram, link: PROFILE.instagram, label: 'Instagram Studio' },
  ];

  return (
    <section
      id="contact"
      aria-label="Contact Section"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative bg-[#050608] overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-cyan-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-mono-tech uppercase tracking-widest text-cyan-400 font-semibold mb-2 block">
            06 // Start a Conversation
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight mb-4">
            Let's Build Something Memorable
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-amber-400 mx-auto rounded-full mb-4" />
          <p className="text-zinc-400 max-w-xl mx-auto text-sm sm:text-base">
            Hiring for an AI / Full-Stack role or launching a new web product? Drop a message below.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Contact Details */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.15 }}
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 shadow-xl">
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-2">
                Reach Out Directly
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mb-6 leading-relaxed">
                Open to full-stack/AI internships, engineering roles, and worldwide freelance projects via{' '}
                <a
                  href={PROFILE.studioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-300 hover:text-cyan-300 underline decoration-amber-400/40 underline-offset-4"
                >
                  {PROFILE.studioName} (auraforge.site)
                </a>
                .
              </p>

              <div className="space-y-3.5 mb-8">
                {contactCards.map((info) => (
                  <div
                    key={info.label}
                    className="flex items-center justify-between p-4 bg-[#0b0e15] rounded-2xl border border-white/[0.07] hover:border-cyan-400/35 transition-all group"
                  >
                    <a href={info.link} className="flex items-center gap-3.5 flex-1 overflow-hidden">
                      <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform shrink-0">
                        <info.icon size={19} />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-[11px] font-mono-tech text-zinc-400">{info.label}</p>
                        <p className="text-xs sm:text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors truncate">
                          {info.value}
                        </p>
                      </div>
                    </a>

                    {info.isEmail && (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="p-2 text-zinc-400 hover:text-cyan-300 transition-colors cursor-pointer"
                        title="Copy email"
                        aria-label="Copy email"
                      >
                        {copiedEmail ? <Check size={17} className="text-emerald-400" /> : <Copy size={17} />}
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div>
                <h4 className="text-[11px] font-mono-tech uppercase tracking-wider text-zinc-400 mb-3">
                  Connect Across Networks
                </h4>
                <div className="flex items-center gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 hover:border-cyan-400/45 text-zinc-300 hover:text-cyan-300 transition-all flex items-center justify-center hover:scale-105"
                    >
                      <social.icon size={18} />
                    </a>
                  ))}
                  <a
                    href={PROFILE.studioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="What The Studio (auraforge.site)"
                    className="px-3.5 h-11 rounded-xl bg-amber-500/10 border border-amber-400/30 hover:border-amber-300 text-amber-200 hover:text-white transition-all flex items-center gap-1.5 text-xs font-mono-tech"
                  >
                    <Globe size={15} className="text-amber-300" />
                    <span>auraforge.site</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Direct Message Form (No tilt wobble while typing) */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.25 }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-panel rounded-3xl p-6 sm:p-9 border border-white/10 shadow-2xl"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <MessageCircle size={20} className="text-cyan-400" />
                <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                  Send a Message
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 mb-6">
                Tell me about your project, role, timeline, or idea.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-mono-tech uppercase tracking-wider text-zinc-300 mb-1.5"
                  >
                    Your Name <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0b0e15] border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400/30 focus:border-cyan-400 text-base sm:text-sm text-white transition-all placeholder:text-zinc-600"
                    placeholder="e.g. Aarav Sharma"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-mono-tech uppercase tracking-wider text-zinc-300 mb-1.5"
                  >
                    Email Address <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0b0e15] border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400/30 focus:border-cyan-400 text-base sm:text-sm text-white transition-all placeholder:text-zinc-600"
                    placeholder="e.g. aarav@company.com"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label
                  htmlFor="message"
                  className="block text-xs font-mono-tech uppercase tracking-wider text-zinc-300 mb-1.5"
                >
                  Your Message <span className="text-cyan-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0b0e15] border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400/30 focus:border-cyan-400 text-base sm:text-sm text-white transition-all placeholder:text-zinc-600 resize-y min-h-[125px]"
                  placeholder="Share your goals, tech stack, or timeline..."
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 px-8 rounded-full font-display font-bold text-sm sm:text-base text-black bg-gradient-to-r from-cyan-300 via-[#d4af37] to-amber-400 hover:brightness-110 transition-all duration-300 shadow-xl shadow-cyan-500/15 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send size={17} />
                    <span>Transmit Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
