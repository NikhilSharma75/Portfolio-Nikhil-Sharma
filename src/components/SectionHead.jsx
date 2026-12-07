export default function SectionHead({ title, children }) {
  return (
    <div className="head">
      <h2 className="h2">{title}</h2>
      {children && <p className="head__sub">{children}</p>}
    </div>
  );
}
