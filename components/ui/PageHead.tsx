import Signal from "@/components/ui/Signal";

export default function PageHead({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="page-head">
      <div className="wrap">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        <Signal />
      </div>
    </header>
  );
}
