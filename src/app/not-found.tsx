import type {Metadata} from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <main className="not-found shell" aria-labelledby="not-found-title">
      <p className="eyebrow">404 · Page not found</p>
      <h1 id="not-found-title">This page isn’t here.</h1>
      <p>The page may have moved, or the address may be incorrect.</p>
      <Link className="button primary" href="/">Return to the portfolio</Link>
    </main>
  );
}
