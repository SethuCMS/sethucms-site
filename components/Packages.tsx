import { LINKS } from '@/lib/content';
import { getPackageGroups } from '@/lib/site-content';

/**
 * The npm packages, in plain words. Each one links to its npm page and shows
 * the command that installs it. `page` is true on the Packages page itself.
 */
export async function Packages({ page = false }: { page?: boolean }) {
  const groups = await getPackageGroups();
  return (
    <section className="packages-section">
      <div className="kicker">Packages / npm, PyPI and pub.dev</div>
      {page ? (
        <h1 className="page-title">Install only what you need.</h1>
      ) : (
        <h2 className="title">Install only what you need.</h2>
      )}
      <p className="sub">
        SethuCMS is published as small packages on npm, a free library of
        JavaScript code, with clients for Python and Dart too. Pick the ones for your job and install them with one
        command. You can browse all of them on{' '}
        <a href={LINKS.npm}>the SethuCMS npm page</a>.
      </p>
      {groups.map((group) => (
        <div key={group.title} className="pkg-group">
          <h2 className="group-title">{group.title}</h2>
          <p className="muted">{group.text}</p>
          <div className="grid">
            {group.packages.map((item) => (
              <div key={item.name} className="card package-card">
                <h3>
                  <a
                    href={`https://www.npmjs.com/package/${item.name}`}
                    rel="noopener"
                  >
                    {item.name}
                  </a>
                </h3>
                <p>{item.text}</p>
                <code className="install">
                  {item.command ?? `npm install ${item.name}`}
                </code>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="pkg-group">
        <h2 className="group-title">Python</h2>
        <p className="muted">Read and write content from a Python script or service.</p>
        <div className="grid">
          <div className="card package-card">
            <h3>
              <a href={LINKS.pypi} rel="noopener">
                sethucms
              </a>
            </h3>
            <p>The Python client for the SethuCMS API, on PyPI. No dependencies.</p>
            <code className="install">pip install sethucms</code>
          </div>
        </div>
      </div>
      <div className="pkg-group">
        <h2 className="group-title">Flutter and Dart</h2>
        <p className="muted">Read and write content from a mobile, web or desktop app.</p>
        <div className="grid">
          <div className="card package-card">
            <h3>
              <a href={LINKS.pubDev} rel="noopener">
                sethucms
              </a>
            </h3>
            <p>The Dart and Flutter client for the SethuCMS API, on pub.dev.</p>
            <code className="install">dart pub add sethucms</code>
          </div>
        </div>
      </div>
    </section>
  );
}
