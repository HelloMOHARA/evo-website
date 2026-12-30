import { logoColour, logoOpacity } from '@/data/logos';

// Client logos on a slow loop, in grey. Pointing at the strip stops it, and pointing at a logo
// shows it in colour (Steve, 30 December 2026). It becomes a plain sideways-scrolling row for
// reduced motion.
export default function LogoCarousel({ logos, label }) {
  const row = (copy) => (
    <ul className="logo-carousel__row" aria-hidden={copy || undefined} aria-label={copy ? undefined : label}>
      {logos.map((l) => (
        <li key={l.name} className={logoColour[l.name] ? 'has-colour' : undefined}>
          <img
            src={l.src}
            alt={copy ? '' : l.name}
            width={l.width}
            height={l.height}
            decoding="async"
            style={{ opacity: logoOpacity[l.name] }}
          />
          {logoColour[l.name] && (
            <img
              className="logo-carousel__colour"
              src={logoColour[l.name]}
              alt=""
              width={l.width}
              height={l.height}
              decoding="async"
            />
          )}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="logo-carousel">
      <div className="logo-carousel__window">
        <div className="logo-carousel__track">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
