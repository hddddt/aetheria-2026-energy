import { UI_TEXT } from '../i18n';

type DotState = 'done' | 'skipped' | 'pending';

interface Props {
  dots: DotState[];
}

export default function ProgressDots({ dots }: Props) {
  return (
    <div className="progress-dots">
      {dots.map((d, i) => (
        <span key={i} className={`progress-dot ${d}`}>
          {d === 'done' ? UI_TEXT.done : d === 'skipped' ? UI_TEXT.skipped : UI_TEXT.pending}
        </span>
      ))}
    </div>
  );
}
