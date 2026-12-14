import type { Metadata } from 'next';
import Link from 'next/link';
import { DOC_GROUPS } from '@/lib/content';
import { allDocs } from '@/lib/docs';

export const metadata: Metadata = {
  title: 'Docs · SethuCMS',
  description: 'Guides for running, using and building on SethuCMS.',
};

/** The Docs home: every guide, grouped by what you want to do. */
export const revalidate = 60;

export default async function DocsHome() {
  const docs = await allDocs();
  return (
    <div className="wrap page">
      <div className="kicker">Docs</div>
      <h1 className="page-title">Everything, in plain words.</h1>
      <p className="sub">
        Guides for running SethuCMS, working in the admin app and building on
        the API. Start with “Start here”.
      </p>
      <p className="sub">
        Prefer to watch?{' '}
        <Link href="/demos">Five short videos with a voice</Link> show how to
        create, update and delete a record, put SethuCMS on your website and
        edit these docs without a redeploy.
      </p>
      <div className="docs-index">
        {[...DOC_GROUPS, { title: 'More', text: 'Newer guides and notes.', slugs: [] }].map((group) => {
          const groupDocs = docs.filter((doc) => doc.group === group.title);
          if (groupDocs.length === 0) return null;
          return (
            <section key={group.title} className="pkg-group docs-group">
              <div className="docs-group-heading">
                <div>
                  <h2 className="group-title">{group.title}</h2>
                  <p className="muted">{group.text}</p>
                </div>
                <span className="doc-count">{groupDocs.length} {groupDocs.length === 1 ? 'guide' : 'guides'}</span>
              </div>
              <div className="grid">
                {groupDocs.map((doc) => (
                  <Link
                    key={doc.slug}
                    href={`/docs/${doc.slug}`}
                    className="card card-link doc-card"
                  >
                    <h3>{doc.title}</h3>
                    <p>{doc.summary}</p>
                    <span className="doc-card-link">Open guide <span aria-hidden="true">↗</span></span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
