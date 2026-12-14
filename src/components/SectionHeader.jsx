import { motion } from 'framer-motion';

/**
 * Reusable section header with consistent spacing, monospace index tag, and reveal animation.
 */
export default function SectionHeader({ indexLabel, title, description, align = 'left' }) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 md:mb-16 ${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}
    >
      <div
        className={`inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-[#121B2A] border border-white/[0.08] text-xs font-mono tracking-wider uppercase text-[#3B82F6] ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" aria-hidden="true" />
        <span>{indexLabel}</span>
      </div>

      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base sm:text-lg text-[#94A3B8] leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
