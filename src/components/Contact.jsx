import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Github,
  MessageCircle,
  Send,
  Copy,
  Check,
  ExternalLink,
  Info,
} from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import SectionHeader from './SectionHeader';

/**
 * Contact section featuring direct contact cards and a transparent mailto-backed form.
 */
export default function Contact() {
  const { contact } = personalInfo;

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mailtoFeedback, setMailtoFeedback] = useState(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore silently.
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formState.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formState.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formState.subject.trim()) nextErrors.subject = 'Please add a subject.';
    if (!formState.message.trim()) nextErrors.message = 'Please write a message.';
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setMailtoFeedback(null);
      return;
    }

    const subject = encodeURIComponent(formState.subject.trim());
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );
    const mailtoHref = `mailto:${contact.email}?subject=${subject}&body=${body}`;

    setMailtoFeedback(mailtoHref);
    window.location.href = mailtoHref;
  };

  const contactCards = [
    {
      id: 'email',
      label: 'Email',
      value: contact.email,
      href: `mailto:${contact.email}`,
      icon: Mail,
      accent: 'blue',
      external: false,
      copyable: true,
    },
    {
      id: 'phone',
      label: 'Phone',
      value: contact.phone,
      href: `tel:${contact.phone}`,
      icon: Phone,
      accent: 'purple',
      external: false,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: `github.com/${contact.githubUsername}`,
      href: contact.githubUrl,
      icon: Github,
      accent: 'blue',
      external: true,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: `${contact.whatsappNumber} (${contact.whatsappUsername})`,
      href: contact.whatsappUrl,
      icon: MessageCircle,
      accent: 'purple',
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 bg-[#101624]/45 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel="05 / Contact"
          title={contact.heading}
          description={contact.description}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Contact Cards Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {contactCards.map((card) => {
              const Icon = card.icon;
              const isPurple = card.accent === 'purple';

              return (
                <div
                  key={card.id}
                  className="group rounded-2xl bg-[#121B2A] border border-white/[0.08] hover:border-[#3B82F6]/40 p-5 transition-colors duration-300 flex items-center justify-between gap-3"
                >
                  <a
                    href={card.href}
                    target={card.external ? '_blank' : undefined}
                    rel={card.external ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 min-w-0 flex-1"
                  >
                    <div
                      className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center border ${
                        isPurple
                          ? 'bg-[#8B5CF6]/10 border-[#8B5CF6]/25 text-[#8B5CF6]'
                          : 'bg-[#3B82F6]/10 border-[#3B82F6]/25 text-[#3B82F6]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="min-w-0">
                      <span className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
                        {card.label}
                      </span>
                      <span className="block text-sm sm:text-[15px] font-medium text-[#F8FAFC] truncate group-hover:text-[#3B82F6] transition-colors">
                        {card.value}
                      </span>
                    </div>
                  </a>

                  {card.copyable ? (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#101624] border border-white/[0.08] hover:border-[#3B82F6]/40 text-xs font-mono text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#3B82F6]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  ) : card.external ? (
                    <ExternalLink
                      className="w-4 h-4 text-[#94A3B8] shrink-0"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
              );
            })}
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 rounded-2xl bg-[#121B2A] border border-white/[0.08] p-6 sm:p-8 shadow-xl shadow-black/20"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-4 py-3 rounded-xl bg-[#101624] border border-white/[0.08] focus:border-[#3B82F6] text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/50 outline-none transition-colors"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-4 py-3 rounded-xl bg-[#101624] border border-white/[0.08] focus:border-[#3B82F6] text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/50 outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder="Backend opportunity, collaboration, or question"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full px-4 py-3 rounded-xl bg-[#101624] border border-white/[0.08] focus:border-[#3B82F6] text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/50 outline-none transition-colors"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full px-4 py-3 rounded-xl bg-[#101624] border border-white/[0.08] focus:border-[#3B82F6] text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/50 outline-none transition-colors resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {/* Transparent Mailto Notice */}
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#101624]/80 border border-white/[0.06] text-xs text-[#94A3B8]">
                <Info className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                <span>
                  This static portfolio uses a <code className="text-[#F8FAFC]">mailto:</code>{' '}
                  compose action to open your default email client directly with{' '}
                  <span className="text-[#F8FAFC]">{contact.email}</span> (no external backend form
                  service configured).
                </span>
              </div>

              {mailtoFeedback && (
                <div
                  role="status"
                  className="p-3.5 rounded-xl bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-xs sm:text-sm text-[#F8FAFC]"
                >
                  Email draft prepared for your mail app. If it didn&apos;t open automatically,{' '}
                  <a
                    href={mailtoFeedback}
                    className="underline text-[#3B82F6] hover:text-[#8B5CF6] font-medium"
                  >
                    click here to compose directly
                  </a>
                  .
                </div>
              )}

              <motion.button
                type="submit"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.99 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-sm font-semibold text-[#F8FAFC] shadow-lg shadow-[#3B82F6]/20 hover:shadow-[#3B82F6]/35 transition-shadow cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
