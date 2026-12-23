export default function SectionHead({ title, lead, center = false, as: H = 'h2', children }) {
  return (
    <div className={`section-head ${center ? 'section-head--center' : ''}`}>
      {title && <H>{title}</H>}
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  );
}
