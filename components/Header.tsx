import Image from 'next/image';
import Link from 'next/link';
import { DOCS_MENU, LINKS } from '@/lib/content';

const NAV = [
  { href: '/#how', label: 'How it works' },
  { href: '/#new', label: 'What’s new' },
  { href: '/#security', label: 'Security' },
  { href: '/packages', label: 'Packages' },
  { href: '/demos', label: 'Demos' },
];

/**
 * The top bar. The Docs item opens a menu on hover or keyboard focus, listing
 * the guides people look for first and the newest additions. On a narrow
 * screen the same links sit behind a Menu button.
 */
export function Header() {
  return (
    <header>
      <Link className="brand" href="/" aria-label="SethuCMS home">
        <Image src="/logo.svg" alt="" width={36} height={36} priority />
        sethucms
      </Link>
      <nav className="links" aria-label="Main">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
        <div className="menu">
          <Link href="/docs" aria-haspopup="true">
            Docs
          </Link>
          <div className="menu-panel">
            {DOCS_MENU.map((item) => (
              <Link key={item.slug} href={`/docs/${item.slug}`}>
                {item.label}
                {item.isNew ? <span className="new-tag">New</span> : null}
              </Link>
            ))}
            <Link href="/docs" className="menu-all">
              All docs
            </Link>
          </div>
        </div>
      </nav>
      <div className="head-actions">
        <a className="btn btn-line" href={LINKS.github}>
          GitHub
        </a>
        <a className="btn btn-dark" href={LINKS.admin}>
          Open the admin
        </a>
        <details className="mobile-menu">
          <summary aria-label="Menu">
            <span aria-hidden="true" />
          </summary>
          <nav aria-label="Main, small screen">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <Link href="/docs">Docs</Link>
            <a href={LINKS.github}>GitHub</a>
          </nav>
        </details>
      </div>
    </header>
  );
}
