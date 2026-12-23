import { apps } from '@/data/site';
import { AppleIcon, PlayStoreIcon } from './Icons';

export default function AppBadges({ app = 'living' }) {
  const a = apps[app];
  const label = app === 'living' ? 'EVO Living' : 'EVO Trades';
  return (
    <div className="app-badges">
      <a
        className="app-badge"
        href={a.appStore}
        target="_blank"
        rel="noopener noreferrer"
      >
        <AppleIcon />
        <span>
          <small>Download on the</small> App Store
          <span className="visually-hidden">: {label}</span>
        </span>
      </a>
      <a
        className="app-badge"
        href={a.googlePlay}
        target="_blank"
        rel="noopener noreferrer"
      >
        <PlayStoreIcon />
        <span>
          <small>Get it on</small> Google Play
          <span className="visually-hidden">: {label}</span>
        </span>
      </a>
    </div>
  );
}
