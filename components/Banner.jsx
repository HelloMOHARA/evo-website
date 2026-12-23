import Link from 'next/link';
import { banner } from '@/data/site';

// The topical message at the top of every page. Change the wording in data/site.js.
export default function Banner() {
  return (
    <aside className="banner" aria-label="Latest update">
      <Link href={banner.href}>
        <span>{banner.text}</span>
      </Link>
    </aside>
  );
}
