import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  Github,
  MessageCircle,
  UserRound,
  ImagePlus,
  Server,
  Database,
  Code2,
  Braces,
} from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

/**
 * Hero section featuring developer identity, CTAs, social links,
 * and a clearly replaceable profile image placeholder.
 */
export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const { hero, contact, availabilityBadge } = personalInfo;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const floatAnimation = (delay = 0, offset = 7) =>
    shouldReduceMotion
      ? {}
      : {
          y: [-offset, offset, -offset],
          transition: {
            duration: 5.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay,
          },
        };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      {/* Subtle Grid & Ambient Gradient Lighting */}
      <div
        className="absolute inset-0 bg-dev-grid opacity-80 pointer-events-none"
        aria-hidden="true"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, #000 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, #000 35%, transparent 100%)',
        }}
      />
      <div
        className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-[#3B82F6]/15 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 -right-20 w-[26rem] h-[26rem] rounded-full bg-[#8B5CF6]/15 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-left"
          >
            {/* Availability Badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#121B2A] border border-white/[0.08] text-xs font-mono font-medium tracking-wider text-[#F8FAFC] shadow-sm">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {!shouldReduceMotion && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3B82F6] opacity-75" />
                  )}
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3B82F6]" />
                </span>
                <span>{availabilityBadge}</span>
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-[#F8FAFC] leading-[1.12]"
            >
              {hero.greeting}
            </motion.h1>

            {/* Professional Heading */}
            <motion.p
              variants={itemVariants}
              className="mt-4 text-xl sm:text-2xl lg:text-[1.65rem] font-display font-semibold tracking-tight leading-snug"
            >
              <span className="text-[#F8FAFC]">Software Engineer &amp; </span>
              <span className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
                Laravel Backend Developer
              </span>
            </motion.p>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-base sm:text-lg text-[#94A3B8] max-w-2xl leading-relaxed"
            >
              {hero.description}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#projects"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-[#F8FAFC] font-semibold text-sm sm:text-base shadow-lg shadow-[#3B82F6]/20 hover:shadow-[#3B82F6]/35 transition-shadow"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#121B2A]/90 border border-white/[0.1] hover:border-[#3B82F6]/50 text-[#F8FAFC] font-semibold text-sm sm:text-base transition-colors"
              >
                <Mail className="w-4 h-4 text-[#3B82F6]" />
                <span>Contact Me</span>
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="mt-10 pt-8 border-t border-white/[0.08] flex flex-wrap items-center gap-3"
            >
              <span className="text-xs font-mono uppercase tracking-wider text-[#94A3B8] mr-2">
                Connect:
              </span>

              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile of Eslam Badrawy Samy"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#121B2A] border border-white/[0.08] hover:border-[#3B82F6]/40 text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                <Github className="w-4 h-4 text-[#3B82F6]" />
                <span>GitHub</span>
              </a>

              <a
                href={`mailto:${contact.email}`}
                aria-label={`Email ${contact.email}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#121B2A] border border-white/[0.08] hover:border-[#3B82F6]/40 text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#8B5CF6]" />
                <span>Email</span>
              </a>

              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${contact.whatsappUsername}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#121B2A] border border-white/[0.08] hover:border-[#3B82F6]/40 text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#3B82F6]" />
                <span>WhatsApp</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Visual Column — Profile Placeholder & Developer Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
              {/* Subtle Ambient Frame Glow */}
              <div
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#3B82F6]/20 via-[#8B5CF6]/15 to-transparent blur-2xl opacity-75 pointer-events-none"
                aria-hidden="true"
              />

              {/* Main Card Frame */}
              <div className="relative rounded-2xl bg-[#121B2A] border border-white/[0.08] p-4 shadow-2xl shadow-black/40">
                {/* Terminal Top Bar */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08]">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  </div>
                  <span className="text-[11px] font-mono text-[#94A3B8]">
                    eslam@laravel-dev:~
                  </span>
                </div>

                {/* Profile Image / Replaceable Placeholder Container */}
                <div
                  className={`relative aspect-[4/4.2] w-full rounded-xl overflow-hidden bg-[#101624] flex flex-col items-center justify-center ${
                    hero.profileImage
                      ? 'border border-white/[0.08]'
                      : 'border border-dashed border-white/[0.14] p-6 text-center'
                  }`}
                >
                  {hero.profileImage ? (
                    <>
                      <img
                        src={hero.profileImage}
                        alt={hero.profileImageAlt}
                        className="w-full h-full object-cover object-top"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#080B12]/45 via-transparent to-transparent pointer-events-none"
                        aria-hidden="true"
                      />
                    </>
                  ) : (
                    <>
                      {/* Subtle Technical Backdrop */}
                      <div
                        className="absolute inset-0 bg-dev-grid opacity-50 pointer-events-none"
                        aria-hidden="true"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-b from-[#3B82F6]/10 via-transparent to-[#8B5CF6]/10 pointer-events-none"
                        aria-hidden="true"
                      />

                      <div className="relative z-10 flex flex-col items-center">
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#121B2A] border border-white/[0.1] flex items-center justify-center shadow-inner mb-5">
                          <UserRound className="w-12 h-12 text-[#3B82F6]" strokeWidth={1.5} />
                        </div>

                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#121B2A]/90 border border-white/[0.08] text-xs font-mono text-[#F8FAFC] mb-2">
                          <ImagePlus className="w-3.5 h-3.5 text-[#8B5CF6]" />
                          <span>Profile Photo Placeholder</span>
                        </span>

                        <p className="text-xs text-[#94A3B8] max-w-[230px] leading-relaxed">
                          Replace in{' '}
                          <code className="text-[#F8FAFC] bg-white/[0.06] px-1.5 py-0.5 rounded">
                            personalInfo.js
                          </code>{' '}
                          when your real portrait is ready.
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {/* Bottom Code Status Strip */}
                <div className="mt-3 pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-[#94A3B8]">
                  <span className="flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-[#3B82F6]" />
                    <span>PHP / Laravel</span>
                  </span>
                  <span className="text-[#F8FAFC]">CS Student</span>
                </div>
              </div>

              {/* Subtle Floating Programming Elements (hidden on very small screens to avoid overflow) */}
              <motion.div
                animate={floatAnimation(0, 4)}
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl glass-panel shadow-lg absolute -top-7 -left-3 text-xs font-mono text-[#F8FAFC]"
                aria-hidden="true"
              >
                <Server className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>RESTful APIs</span>
              </motion.div>

              <motion.div
                animate={floatAnimation(1.2, 5)}
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl glass-panel shadow-lg absolute -bottom-7 right-4 text-xs font-mono text-[#F8FAFC]"
                aria-hidden="true"
              >
                <Database className="w-3.5 h-3.5 text-[#8B5CF6]" />
                <span>MySQL / OOP</span>
              </motion.div>

              <motion.div
                animate={floatAnimation(2.1, 4)}
                className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg glass-panel shadow-md absolute top-14 -right-8 text-[11px] font-mono text-[#94A3B8]"
                aria-hidden="true"
              >
                <Braces className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>Clean Code</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
