import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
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
import { PROFILE } from '../data/portfolio';

export function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    toast.success('Email copied to clipboard!');
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();
    if (!message) {
      toast.error('Please enter a message.');
      return;
    }

    const subject = name ? `Portfolio message from ${name}` : 'Portfolio message';
    const signature = [name, email].filter(Boolean).join('\r\n');
    const body = [message.replace(/\r?\n/g, '\r\n'), signature].filter(Boolean).join('\r\n\r\n');
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative bg-ivory overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-pine/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-mono-tech uppercase tracking-widest text-pine font-semibold mb-2 block">
            06 // Start a Conversation
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-navy tracking-tight mb-4">
            Let's Build Something Memorable
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pine to-clay mx-auto rounded-full mb-4" />
          <p className="text-slatecopy max-w-xl mx-auto text-sm sm:text-base">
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
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-navy/10 shadow-xl">
              <h3 className="text-xl sm:text-2xl font-display font-bold text-navy mb-2">
                Reach Out Directly
              </h3>
              <p className="text-xs sm:text-sm text-slatecopy mb-6 leading-relaxed">
                Open to full-stack/AI internships, engineering roles, and worldwide freelance projects via{' '}
                <a
                  href={PROFILE.studioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-clay hover:text-pine underline decoration-clay/40 underline-offset-4"
                >
                  {PROFILE.studioName} (auraforge.site)
                </a>
                .
              </p>

              <div className="space-y-3.5 mb-8">
                {contactCards.map((info) => (
                  <div
                    key={info.label}
                    className="flex items-center justify-between p-4 bg-surface rounded-2xl border border-navy/[0.07] hover:border-pine/35 transition-all group"
                  >
                    <a href={info.link} className="flex items-center gap-3.5 flex-1 overflow-hidden">
                      <div className="w-11 h-11 rounded-xl bg-navy/[0.04] border border-navy/10 flex items-center justify-center text-pine group-hover:scale-105 transition-transform shrink-0">
                        <info.icon size={19} />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-[11px] font-mono-tech text-slatecopy">{info.label}</p>
                        <p className="text-xs sm:text-sm font-semibold text-navy group-hover:text-pine transition-colors truncate">
                          {info.value}
                        </p>
                      </div>
                    </a>

                    {info.isEmail && (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="p-2 text-slatecopy hover:text-pine transition-colors cursor-pointer"
                        title="Copy email"
                        aria-label="Copy email"
                      >
                        {copiedEmail ? <Check size={17} className="text-pine" /> : <Copy size={17} />}
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div>
                <h4 className="text-[11px] font-mono-tech uppercase tracking-wider text-slatecopy mb-3">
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
                      className="w-11 h-11 rounded-xl bg-navy/[0.04] border border-navy/10 hover:border-pine/45 text-slatecopy hover:text-pine transition-all flex items-center justify-center hover:scale-105"
                    >
                      <social.icon size={18} />
                    </a>
                  ))}
                  <a
                    href={PROFILE.studioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="What The Studio (auraforge.site)"
                    className="px-3.5 h-11 rounded-xl bg-peach border border-clay/30 hover:border-clay text-clay hover:text-navy transition-all flex items-center gap-1.5 text-xs font-mono-tech"
                  >
                    <Globe size={15} className="text-clay" />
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
              className="glass-panel rounded-3xl p-6 sm:p-9 border border-navy/10 shadow-2xl"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <MessageCircle size={20} className="text-pine" />
                <h3 className="text-xl sm:text-2xl font-display font-bold text-navy">
                  Send a Message
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slatecopy mb-6">
                Tell me about your project, role, timeline, or idea.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-mono-tech uppercase tracking-wider text-slatecopy mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-surface border border-navy/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-pine/30 focus:border-pine text-base sm:text-sm text-navy transition-all placeholder:text-slatecopy"
                    placeholder="e.g. Aarav Sharma"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-mono-tech uppercase tracking-wider text-slatecopy mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-surface border border-navy/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-pine/30 focus:border-pine text-base sm:text-sm text-navy transition-all placeholder:text-slatecopy"
                    placeholder="e.g. aarav@company.com"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label
                  htmlFor="message"
                  className="block text-xs font-mono-tech uppercase tracking-wider text-slatecopy mb-1.5"
                >
                  Your Message <span className="text-pine">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-surface border border-navy/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-pine/30 focus:border-pine text-base sm:text-sm text-navy transition-all placeholder:text-slatecopy resize-y min-h-[125px]"
                  placeholder="Share your goals, tech stack, or timeline..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 px-8 rounded-full font-display font-bold text-sm sm:text-base text-surface bg-navy hover:brightness-110 transition-all duration-300 shadow-xl shadow-navy/15 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send size={17} />
                <span>Transmit Message</span>
              </button>
              <p className="mt-3 text-center text-xs text-slatecopy">
                Opens a draft in your email app. Review it and press Send there.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
