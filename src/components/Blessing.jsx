import Section from './Section';
import { HeartDivider } from './Ornaments';
import { theme } from '../data/theme';

/** "A Journey Written in Faith & Love" card: short message, then the Quranic dua with its translation. */
export default function Blessing({ data }) {
  const { title, message, arabic, translation, reference } = data;
  const { textColor, textShadow } = theme.welcome;

  return (
    <Section>
      <div className="max-w-lg mx-auto text-center">
        <h2 className="font-calligraphy text-4xl md:text-5xl text-primary mb-2 leading-tight">{title}</h2>

        <p
          className="font-calligraphic text-lg md:text-xl leading-relaxed mt-5 whitespace-pre-line"
          style={{ color: textColor, textShadow }}
        >
          {message}
        </p>

        <HeartDivider />

        <p
          dir="rtl"
          lang="ar"
          className="mt-2"
          style={{
            fontFamily: "'Amiri', 'Noto Naskh Arabic', serif",
            fontSize: 'clamp(1.5rem, 6.5vw, 2rem)',
            lineHeight: 2.1,
            color: 'hsl(268 30% 20%)',
          }}
        >
          {arabic}
        </p>

        <p
          className="font-calligraphic italic text-base md:text-lg leading-relaxed mt-5 text-muted-foreground whitespace-pre-line"
        >
          {translation}
        </p>
        <p className="font-calligraphic text-sm uppercase tracking-[0.15em] mt-3 text-muted-foreground">
          {reference}
        </p>
      </div>
    </Section>
  );
}
