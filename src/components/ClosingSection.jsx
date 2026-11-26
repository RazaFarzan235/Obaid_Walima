import Section from './Section';
import { HeartDivider, WaveDivider } from './Ornaments';
import { theme } from '../data/theme';
import '../styles/closing.css';

/** "2026-12-27" -> "27 . 12 . 2026" */
function formatSealDate(isoDate) {
  const [y, m, d] = String(isoDate).split('-');
  return y && m && d ? `${d} . ${m} . ${y}` : '';
}

/** Thank-you block at the very end of the invitation (monogram seal, names, "With best compliments from"). */
export default function ClosingSection({ data, date, names }) {
  const { title, message, monogram, complimentsTitle, complimentsFrom } = data;
  const { accent, textColor, textShadow } = theme.welcome;
  const sealDate = formatSealDate(date);

  return (
    <Section>
      <div className="max-w-lg mx-auto text-center">
        <h2 className="font-calligraphy text-4xl md:text-5xl text-primary leading-tight">{title}</h2>
        <HeartDivider />
        <p
          className="font-calligraphic text-xl md:text-2xl italic leading-relaxed"
          style={{ color: textColor, textShadow }}
        >
          {message}
        </p>

        <div className="closing-seal" role="img" aria-label={`${names}, ${sealDate}`}>
          <span className="closing-monogram">{monogram}</span>
          <span className="closing-seal-date">{sealDate}</span>
        </div>

        <p
          className="font-calligraphy text-3xl md:text-4xl text-primary leading-snug whitespace-pre-line"
          style={{ textWrap: 'balance' }}
        >
          {names}
        </p>

        <div
          className="closing-rule"
          style={{ background: `linear-gradient(to right, transparent, ${accent}, transparent)` }}
        />

        <p className="font-calligraphy text-2xl md:text-3xl text-primary">{complimentsTitle}</p>
        <p className="font-calligraphic text-lg md:text-xl mt-2" style={{ color: textColor }}>
          {complimentsFrom}
        </p>

        <WaveDivider className="w-full text-primary mt-10 rotate-180" />
      </div>
    </Section>
  );
}
