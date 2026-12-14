import { motion } from 'framer-motion';
import { Layers, Server, BookOpen, Terminal } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import SectionHeader from './SectionHeader';

const iconMap = {
  Layers,
  Server,
  BookOpen,
};

/**
 * About Me section introducing Eslam's engineering mindset and core focus pillars.
 */
export default function About() {
  const { about, fullName, specialization, educationBadge } = personalInfo;

  return (
    <section
      id="about"
      className="relative py-20 md:py-28 bg-[#101624]/45 border-y border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel="01 / Introduction"
          title={about.title}
        />

        {/* Intro Narrative + Developer Spec Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-5 text-[#94A3B8] text-base sm:text-lg leading-relaxed"
          >
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx} className={idx === 0 ? 'text-[#F8FAFC]/95 font-medium' : ''}>
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Clean Technical Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 rounded-2xl bg-[#121B2A] border border-white/[0.08] p-6 shadow-xl shadow-black/20"
          >
            <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-white/[0.08]">
              <Terminal className="w-4 h-4 text-[#3B82F6]" />
              <span className="font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
                Developer Profile
              </span>
            </div>

            <dl className="space-y-3.5 text-sm font-mono">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#94A3B8]">name:</dt>
                <dd className="text-[#F8FAFC] sm:text-right">{fullName}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#94A3B8]">focus:</dt>
                <dd className="text-[#3B82F6] sm:text-right">{specialization}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#94A3B8]">academic:</dt>
                <dd className="text-[#F8FAFC] sm:text-right">{educationBadge}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#94A3B8]">mindset:</dt>
                <dd className="text-[#8B5CF6] sm:text-right">Clean &amp; Scalable Code</dd>
              </div>
            </dl>
          </motion.div>
        </div>

        {/* Three Focus Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {about.pillars.map((pillar, index) => {
            const IconComponent = iconMap[pillar.icon] || Layers;
            const isMiddle = index === 1;

            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl bg-[#121B2A] border border-white/[0.08] hover:border-[#3B82F6]/40 p-6 sm:p-7 transition-colors duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 border ${
                    isMiddle
                      ? 'bg-[#8B5CF6]/10 border-[#8B5CF6]/25 text-[#8B5CF6]'
                      : 'bg-[#3B82F6]/10 border-[#3B82F6]/25 text-[#3B82F6]'
                  } group-hover:scale-105 transition-transform duration-300`}
                >
                  <IconComponent className="w-6 h-6" />
                </div>

                <h3 className="text-lg font-bold text-[#F8FAFC] mb-2.5">
                  {pillar.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#94A3B8] leading-relaxed">
                  {pillar.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
