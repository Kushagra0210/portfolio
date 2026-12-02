export function SectionHeading({ number, title, copy }: { number: string; title: string; copy?: string }) {
  return (
    <div className="section-heading">
      <div className="section-index">{number}</div>
      <div><h2>{title}</h2>{copy ? <p className="section-copy">{copy}</p> : null}</div>
    </div>
  );
}
