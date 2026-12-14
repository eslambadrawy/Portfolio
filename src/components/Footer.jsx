import { Github, Mail, MessageCircle, Terminal, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

/**
 * Footer featuring developer signature, social links, and copyright notice.
 */
export default function Footer() {
  const { brandName, contact, footer } = personalInfo;

  return (
    <footer className="bg-[#080B12] border-t border-white/[0.08] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/[0.06]">
          {/* Brand & Tagline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <a
              href="#home"
              className="inline-flex items-center gap-2 font-mono font-bold text-base tracking-wider text-[#F8FAFC] mb-2"
            >
              <Terminal className="w-4 h-4 text-[#3B82F6]" />
              <span>{brandName}</span>
            </a>
            <p className="text-sm text-[#94A3B8]">{footer.tagline}</p>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-xl bg-[#121B2A] border border-white/[0.08] hover:border-[#3B82F6]/50 flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${contact.email}`}
              aria-label="Email"
              className="w-10 h-10 rounded-xl bg-[#121B2A] border border-white/[0.08] hover:border-[#3B82F6]/50 flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>

            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-10 h-10 rounded-xl bg-[#121B2A] border border-white/[0.08] hover:border-[#3B82F6]/50 flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <a
              href="#home"
              aria-label="Back to top"
              className="w-10 h-10 rounded-xl bg-[#121B2A] border border-white/[0.08] hover:border-[#8B5CF6]/50 flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] transition-colors ml-1"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#94A3B8]">
          <p>{footer.copyright}</p>
          <p className="font-mono">Built with React, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
