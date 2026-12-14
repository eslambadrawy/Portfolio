import { motion } from 'framer-motion';
import {
  Server,
  Cpu,
  Database,
  Layout,
  Wrench,
  FileCode2,
  Boxes,
  Webhook,
  Terminal,
  Component,
  Table2,
  Code2,
  Palette,
  Braces,
  GitBranch,
  Github,
  SquareTerminal,
} from 'lucide-react';
import { skillCategories } from '../data/skills';
import SectionHeader from './SectionHeader';

const iconRegistry = {
  Server,
  Cpu,
  Database,
  Layout,
  Wrench,
  FileCode2,
  Boxes,
  Webhook,
  Terminal,
  Component,
  Table2,
  Code2,
  Palette,
  Braces,
  GitBranch,
  Github,
  SquareTerminal,
};

/**
 * Technical Skills section organized strictly by category without arbitrary percentages.
 */
export default function Skills() {
  return (
    <section id="skills" className="relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel="02 / Capabilities"
          title="Technical Skills"
          description="Core technologies, languages, and engineering tools I use to design and build backend applications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((group, groupIdx) => {
            const CategoryIcon = iconRegistry[group.icon] || Server;
            const isPurple = group.accent === 'purple';

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: groupIdx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`rounded-2xl bg-[#121B2A] border border-white/[0.08] hover:border-white/[0.16] p-6 transition-colors duration-300 flex flex-col ${
                  groupIdx === 0 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                {/* Category Header */}
                <div className="flex items-start gap-3.5 mb-5 pb-4 border-b border-white/[0.08]">
                  <div
                    className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center border ${
                      isPurple
                        ? 'bg-[#8B5CF6]/10 border-[#8B5CF6]/25 text-[#8B5CF6]'
                        : 'bg-[#3B82F6]/10 border-[#3B82F6]/25 text-[#3B82F6]'
                    }`}
                  >
                    <CategoryIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#F8FAFC]">
                      {group.category}
                    </h3>
                    <p className="text-xs text-[#94A3B8] mt-0.5 leading-snug">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                {/* Skill Tiles */}
                <div className="space-y-3 flex-1">
                  {group.skills.map((skill) => {
                    const SkillIcon = iconRegistry[skill.icon] || Code2;
                    return (
                      <div
                        key={skill.name}
                        className="group/item flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3.5 py-3 rounded-xl bg-[#101624] border border-white/[0.06] hover:border-[#3B82F6]/35 transition-colors duration-200"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <SkillIcon
                            className={`w-4 h-4 shrink-0 ${
                              isPurple ? 'text-[#8B5CF6]' : 'text-[#3B82F6]'
                            }`}
                          />
                          <span className="text-sm font-medium text-[#F8FAFC] leading-snug">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-[#94A3B8] shrink-0">
                          {skill.tag}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
