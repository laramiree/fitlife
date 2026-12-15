type SectionTitleProps = { label: string; title: string; text?: string };

function SectionTitle({ label, title, text }: SectionTitleProps) {
  return (
    <div className="section-title">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      {text && <p className="muted mt-3">{text}</p>}
    </div>
  );
}

export default SectionTitle;
