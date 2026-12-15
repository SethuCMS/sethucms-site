import type { Metadata } from 'next';
import { LINKS } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Privacy policy · SethuCMS',
  description:
    'What this website collects (very little), what it does not, and how SethuCMS the software treats your data.',
};

/** What the website and the software do with personal data. */
export default function PrivacyPage() {
  return (
    <div className="wrap page">
      <div className="kicker">Legal</div>
      <h1 className="page-title">Privacy policy</h1>
      <p className="sub">Last updated 15 December 2026.</p>
      <div className="prose legal">
        <h2>The short version</h2>
        <p>
          This website has no accounts, no forms and no advertising. It sets no
          cookies. We count page views with a privacy-friendly tool and do not
          collect your name, email address or anything that identifies you. The
          SethuCMS software runs on your own machine, so the content in your
          database never passes through us.
        </p>

        <h2>This website</h2>
        <h3>What is counted</h3>
        <p>
          We use Vercel Web Analytics to count visits. It records which page
          was viewed, the referring page, and broad details such as country,
          browser and device type. It uses no cookies and does not follow you
          from one site to another.
        </p>
        <h3>What our host sees</h3>
        <p>
          The site is hosted on Vercel. Like any web host, Vercel receives your
          IP address and request details when your browser asks for a page, and
          keeps ordinary server logs. We do not use that information to
          identify visitors. See{' '}
          <a href="https://vercel.com/legal/privacy-policy">
            Vercel’s privacy policy
          </a>{' '}
          for how they handle it.
        </p>
        <h3>What we do not do</h3>
        <ul>
          <li>We do not sell or share personal data.</li>
          <li>We do not use advertising or tracking cookies.</li>
          <li>We do not build profiles of visitors.</li>
        </ul>
        <h3>Videos and fonts</h3>
        <p>
          The demo videos and the fonts are served from this site itself. They
          are not loaded from another company’s servers.
        </p>

        <h2>The SethuCMS software</h2>
        <p>
          SethuCMS is a program you run yourself, next to your own database. We
          do not receive your content, your users or your audit log. What the
          software stores, and for how long, is decided by you and the
          databases you connect.
        </p>
        <ul>
          <li>
            <b>Signing in.</b> If you turn on sign-in with Google or GitHub,
            those providers tell your gateway who you are, under their own
            privacy policies. The gateway keeps the sign-in attempt in an
            encrypted cookie that only it can read.
          </li>
          <li>
            <b>Tokens.</b> The admin app keeps your session token in memory and
            in session storage in your browser. It is cleared when you close
            the tab or sign out.
          </li>
          <li>
            <b>Audit log.</b> The gateway records who did what, so changes can
            be reviewed. It is stored where you choose to keep it.
          </li>
        </ul>
        <p>
          If you run SethuCMS for other people, you are responsible for telling
          them what you store about them and for following the privacy laws
          that apply to you.
        </p>

        <h2>Your rights</h2>
        <p>
          Because this website holds no personal data that identifies you, there
          is usually nothing to access, correct or delete. If you think we hold
          something about you, tell us and we will look into it.
        </p>

        <h2>Children</h2>
        <p>This website is not aimed at children under 13.</p>

        <h2>Changes</h2>
        <p>
          If we change this policy, we will update the date above. The history
          is public in the website’s code on{' '}
          <a href={LINKS.github}>GitHub</a>.
        </p>

        <h2>Contact</h2>
        <p>
          Open an issue on <a href={LINKS.github}>GitHub</a>. Please do not post
          private details in a public issue; say you have a privacy question and
          we will arrange a private way to talk.
        </p>
      </div>
    </div>
  );
}
