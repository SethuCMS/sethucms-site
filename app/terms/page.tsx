import type { Metadata } from 'next';
import Link from 'next/link';
import { LINKS } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Terms of use · SethuCMS',
  description:
    'The terms for using the SethuCMS website, and how they relate to the open-source licence of the software.',
};

/** Terms for the website, and a pointer to the licence for the software. */
export default function TermsPage() {
  return (
    <div className="wrap page">
      <div className="kicker">Legal</div>
      <h1 className="page-title">Terms of use</h1>
      <p className="sub">Last updated 15 December 2026.</p>
      <div className="prose legal">
        <h2>Two things, two sets of terms</h2>
        <p>
          These terms cover this website. The SethuCMS software is covered by
          its open-source licence, the MIT licence, which is written out on the{' '}
          <Link href="/open-source">Open source</Link> page. Where the two
          differ, the licence decides what you may do with the software.
        </p>

        <h2>Using this website</h2>
        <p>
          You may read, link to and share this website. Please do not misuse it:
          do not try to break it, overload it, scan it for weaknesses without
          permission, or use it to harm others. If you find a security problem,
          tell us through <a href={LINKS.github}>GitHub</a> before making it
          public.
        </p>

        <h2>The software is provided as it is</h2>
        <p>
          SethuCMS is version 0.1.0 and still early. It is provided “as is”,
          without warranty of any kind, express or implied, including
          merchantability, fitness for a particular purpose and
          non-infringement. The authors and contributors are not liable for any
          claim, damage or loss that arises from using it, including lost or
          damaged data.
        </p>
        <p>
          Try it on a copy of your data first, keep backups, and test it in your
          own setting before you rely on it. The status table on the home page
          says what has and has not been tested.
        </p>

        <h2>Guides and examples</h2>
        <p>
          The guides, tutorials and videos are written in good faith and may
          contain mistakes or go out of date. Check them against your own
          situation. They are information, not professional, legal or security
          advice.
        </p>

        <h2>Contributions</h2>
        <p>
          If you send code, docs or other work to a SethuCMS repository, you
          confirm you have the right to share it and you agree it may be used
          under the same licence as the project it joins, unless that project
          says otherwise.
        </p>

        <h2>Names and logos</h2>
        <p>
          The licence covers the code, not the SethuCMS name or logo. You may
          say your project works with SethuCMS. Please do not suggest that we
          made or endorse something we did not.
        </p>

        <h2>Third-party services and links</h2>
        <p>
          This website links to other sites such as GitHub, npm, PyPI and
          pub.dev, and the software can connect to services such as Google or
          GitHub sign-in and the databases you choose. They have their own terms
          and policies, and we are not responsible for them.
        </p>

        <h2>Limits of liability</h2>
        <p>
          To the fullest extent the law allows, we are not liable for any
          indirect or consequential loss from using this website. Nothing here
          limits a right you have by law that cannot be limited.
        </p>

        <h2>Changes</h2>
        <p>
          We may update these terms. The date at the top shows the latest
          version, and the history is public on{' '}
          <a href={LINKS.github}>GitHub</a>. Continuing to use the website
          means you accept the current terms.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these terms? Open an issue on{' '}
          <a href={LINKS.github}>GitHub</a>. Our{' '}
          <Link href="/privacy">privacy policy</Link> explains what the website
          collects.
        </p>
      </div>
    </div>
  );
}
