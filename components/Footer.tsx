import Image from 'next/image';
import Link from 'next/link';
import { LINKS } from '@/lib/content';

/** Closing links, in three short groups. */
export function Footer() {
  return (
    <footer>
      <div className="foot-brand">
        <span className="brand">
          <Image src="/logo.svg" alt="" width={28} height={28} />
          sethucms
        </span>
        <p>Use the database you already have.</p>
        <small>© 2026 SethuCMS. MIT licensed.</small>
      </div>
      <nav aria-label="Footer">
        <div>
          <h2>Learn</h2>
          <Link href="/docs">Docs</Link>
          <Link href="/demos">Demos</Link>
          <Link href="/packages">Packages</Link>
        </div>
        <div>
          <h2>Install</h2>
          <a href={LINKS.npm}>npm</a>
          <a href={LINKS.pubDev}>pub.dev</a>
          <a href={LINKS.pypi}>PyPI</a>
        </div>
        <div>
          <h2>Project</h2>
          <a href={LINKS.github}>GitHub</a>
          <a href={LINKS.admin}>Admin</a>
          <a href={LINKS.status}>Status</a>
        </div>
        <div>
          <h2>Legal</h2>
          <Link href="/open-source">Open source</Link>
          <Link href="/terms">Terms of use</Link>
          <Link href="/privacy">Privacy policy</Link>
        </div>
      </nav>
    </footer>
  );
}
