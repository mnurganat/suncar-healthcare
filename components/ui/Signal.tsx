/** Фирменный мотив: линия сигнала, как на ЭЭГ и ЭКГ, с разрывом-рамкой из логотипа. */
export default function Signal({ className = "" }: { className?: string }) {
  return (
    <svg className={`signal ${className}`} viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M0 40H150l12-9 12 18 12-9h90l10 6 12-44 14 70 11-32h110l8-6 8 12 8-18 8 24 8-12h150l12-9 12 18 12-9h90l10 6 12-44 14 70 11-32h130l8-6 8 12 8-18 8 24 8-12H1200"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />
    </svg>
  );
}
