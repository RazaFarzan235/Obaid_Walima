import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { theme } from '../data/theme';

const { accent, textColor, textShadow } = theme.welcome;

function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 my-4">
      <div className="h-px w-20" style={{ background: `linear-gradient(to right, transparent, ${accent})` }} />
      <Heart size={14} style={{ color: accent }} fill="currentColor" />
      <div className="h-px w-20" style={{ background: `linear-gradient(to left, transparent, ${accent})` }} />
    </div>
  );
}

/** Thin gold rule with a small star, under the Bismillah. */
function StarDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-4" aria-hidden="true">
      <div className="h-px w-16" style={{ background: `linear-gradient(to right, transparent, ${accent})` }} />
      <svg width="12" height="12" viewBox="0 0 12 12">
        <path d="M6 0.3 L6.95 5.05 L11.7 6 L6.95 6.95 L6 11.7 L5.05 6.95 L0.3 6 L5.05 5.05 Z" fill={accent} />
      </svg>
      <div className="h-px w-16" style={{ background: `linear-gradient(to left, transparent, ${accent})` }} />
    </div>
  );
}

/** Gold crescent and two small stars, set above the Arabic line. */
function CrescentMark() {
  return (
    <svg viewBox="0 0 148 72" width="108" height="52" aria-hidden="true" style={{ display: 'block', margin: '0 auto 0.15rem' }}>
      <defs>
        <mask id="bismillah-crescent">
          <rect width="148" height="72" fill="black" />
          <circle cx="64" cy="42" r="20" fill="white" />
          <circle cx="74" cy="36" r="16.2" fill="black" />
        </mask>
      </defs>
      <g fill={accent}>
        <circle cx="64" cy="42" r="20" mask="url(#bismillah-crescent)" />
        <path d="M98 16.5 L100.5 23.2 L107.4 25.5 L100.5 27.8 L98 34.5 L95.5 27.8 L88.6 25.5 L95.5 23.2 Z" />
        <path d="M116 6.5 L117.6 11.2 L122.4 12.6 L117.6 14 L116 18.7 L114.4 14 L109.6 12.6 L114.4 11.2 Z" opacity="0.8" />
      </g>
    </svg>
  );
}

/** Arabic Bismillah, gold crescent, and English line, shown above the memorial names. */
function Bismillah({ arabic, english }) {
  if (!arabic) return null;
  return (
    <motion.div
      style={{ containerType: 'inline-size' }}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <CrescentMark />
      <p
        dir="rtl"
        lang="ar"
        style={{
          fontFamily: "Amiri, 'Noto Naskh Arabic', serif",
          fontWeight: 700,
          fontSize: 'clamp(1.65rem, 12cqi, 4.15rem)',
          lineHeight: 1.95,
          color: textColor,
          margin: 0,
        }}
      >
        {arabic}
      </p>
      {english ? (
        <p
          className="font-calligraphic italic"
          style={{
            color: accent,
            fontSize: 'clamp(0.95rem, 3.4cqi, 1.3rem)',
            lineHeight: 1.45,
            marginTop: '0.45rem',
            whiteSpace: 'pre-line',
          }}
        >
          {english}
        </p>
      ) : null}
      <StarDivider />
    </motion.div>
  );
}

/** One person's block: large script name, then "S/O - ..." / "D/O - ..." and an optional address line. */
function Person({ name, relation, residence }) {
  return (
    <div>
      <h2
        className="font-dancing leading-tight break-words"
        style={{ color: textColor, textShadow, fontSize: 'clamp(2.5rem, 12vw, 4.5rem)' }}
      >
        {name}
      </h2>
      <p
        className="font-calligraphic text-base md:text-lg tracking-[0.06em] mt-1"
        style={{ color: textColor, opacity: 0.85 }}
      >
        {relation}
      </p>
      {residence ? (
        <p
          className="font-calligraphic text-sm md:text-base mt-1 px-2 whitespace-pre-line"
          style={{ color: textColor, opacity: 0.7 }}
        >
          Resi: {residence}
        </p>
      ) : null}
    </div>
  );
}

/**
 * "In loving memory of ..." card shown between the opening envelope and the welcome message.
 * It sits on the same paper artwork as the welcome message (the artwork starts at the top of this block).
 */
export default function FamilyIntro({ data }) {
  const { bismillahArabic, bismillahEnglish, memoryTitle, memoryNames, groom, bride } = data;

  return (
    <motion.section
      className="relative px-10 md:px-14 overflow-hidden"
      style={{ paddingTop: 'clamp(8rem, 16vw, 11.5rem)' }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9 }}
    >
      <div className="max-w-2xl mx-auto text-center relative">
        <Bismillah arabic={bismillahArabic} english={bismillahEnglish} />

        <p
          className="font-calligraphic text-sm md:text-base uppercase tracking-[0.25em] mb-4"
          style={{ color: accent }}
        >
          {memoryTitle}
        </p>
        <p
          className="font-calligraphic text-xl md:text-2xl leading-relaxed whitespace-pre-line"
          style={{ color: textColor, textShadow }}
        >
          {memoryNames}
        </p>

        <Divider />

        <Person name={groom.name} relation={groom.relation} residence={groom.residence} />

        <p className="font-dancing text-4xl md:text-5xl my-1" style={{ color: accent }}>
          &amp;
        </p>

        <Person name={bride.name} relation={bride.relation} residence={bride.residence} />
      </div>
    </motion.section>
  );
}
