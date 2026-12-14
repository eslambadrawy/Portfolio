import { motion } from 'framer-motion';
import { GraduationCap, Building2, Clock, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import SectionHeader from './SectionHeader';

/**
 * Education section presenting degree, editable institution field, and academic status.
 */
export default function Education() {
  const { education } = personalInfo;

  return (
    <section id="education" className="relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel="04 / Academic Background"
          title={education.sectionTitle}
        />

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative pl-6 sm:pl-10 border-l border-white/[0.12] max-w-3xl"
        >
          {/* Timeline Node */}
          <span
            className="absolute -left-[9px] top-6 w-4 h-4 rounded-full bg-[#080B12] border-2 border-[#3B82F6] shadow-[0_0_12px_rgba(59,130,246,0.6)]"
            aria-hidden="true"
          />

          <article className="rounded-2xl bg-[#121B2A] border border-white/[0.08] hover:border-[#3B82F6]/35 p-6 sm:p-8 transition-colors duration-300">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-[#3B82F6]/10 border border-[#3B82F6]/25 flex items-center justify-center text-[#3B82F6]">
                  <GraduationCap className="w-6 h-6" />
                </div>

                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
                    Degree
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] mt-0.5">
                    {education.degree}
                  </h3>
                </div>
              </div>

              {/* Academic Status Badge */}
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#101624] border border-white/[0.08] text-xs font-mono text-[#F8FAFC]">
                <Clock className="w-3.5 h-3.5 text-[#8B5CF6]" />
                <span>{education.academicStatus}</span>
              </span>
            </div>

            {/* Institution Field (Editable in src/data/personalInfo.js) */}
            <div className="rounded-xl bg-[#101624] border border-white/[0.06] p-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <Building2 className="w-4 h-4 text-[#8B5CF6] shrink-0" />
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-[#94A3B8]">
                    Institution
                  </span>
                  <span className="text-sm sm:text-base font-medium text-[#F8FAFC]">
                    {education.institution}
                  </span>
                </div>
              </div>

              <span className="text-[11px] font-mono text-[#94A3B8]">
                Academic Status: <strong className="text-[#F8FAFC]">{education.academicStatus}</strong>
              </span>
            </div>

            {/* Core Areas */}
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-3">
                Core Study Areas
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {education.focusAreas.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2.5 text-sm text-[#94A3B8]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </motion.div>
      </div>
    </section>
  );
}
