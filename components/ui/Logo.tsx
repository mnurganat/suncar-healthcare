// Временный логотип. Заменить на вектор клиента, когда пришлют.
export default function Logo({ tagline }: { tagline: string }) {
  return (
    <span className="logo">
      <span className="logo-mark">SHL</span>
      <span className="logo-text">
        <span className="logo-name">Suncar Healthcare</span>
        <span className="logo-tagline">{tagline}</span>
      </span>
    </span>
  );
}
