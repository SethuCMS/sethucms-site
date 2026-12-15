import type { Metadata } from 'next';
import Link from 'next/link';
import { LINKS } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Open source licence · SethuCMS',
  description:
    'SethuCMS is free software under the MIT licence. What that lets you do, and the full licence text.',
};

const LICENCE = `MIT License

Copyright (c) 2026 sethucms

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

/** The licence in plain words, then in full. */
export default function OpenSourcePage() {
  return (
    <div className="wrap page">
      <div className="kicker">Legal</div>
      <h1 className="page-title">Open source</h1>
      <p className="sub">
        SethuCMS is free software under the MIT licence. You can use it for
        anything, including at work and in products you sell.
      </p>
      <div className="prose legal">
        <h2>In plain words</h2>
        <h3>You may</h3>
        <ul>
          <li>Use SethuCMS for personal, work or commercial projects.</li>
          <li>Change it, and run your changed version.</li>
          <li>Share it, and sell it as part of something larger.</li>
        </ul>
        <h3>You must</h3>
        <ul>
          <li>
            Keep the copyright line and the licence text with any copy you pass
            on.
          </li>
        </ul>
        <h3>You should know</h3>
        <ul>
          <li>It comes with no warranty and no promise of support.</li>
          <li>
            The authors are not liable for what happens when you use it. See the{' '}
            <Link href="/terms">terms of use</Link>.
          </li>
          <li>
            The licence covers the code. It does not give you the SethuCMS name
            or logo.
          </li>
        </ul>
        <p>
          This is a summary to help you read the licence, not a replacement for
          it. The licence text below is what applies.
        </p>

        <h2>Where the code lives</h2>
        <p>
          All repositories are on <a href={LINKS.github}>GitHub</a>. The
          packages are on <a href={LINKS.npm}>npm</a>,{' '}
          <a href={LINKS.pypi}>PyPI</a> and <a href={LINKS.pubDev}>pub.dev</a>.
          Issues, questions and pull requests are welcome.
        </p>

        <h2>Dependencies</h2>
        <p>
          SethuCMS is built on other open-source software, each under its own
          licence. Each package lists its dependencies in its own repository.
        </p>

        <h2>The licence</h2>
        <pre aria-label="The MIT licence">{LICENCE}</pre>
      </div>
    </div>
  );
}
