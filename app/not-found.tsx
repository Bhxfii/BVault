import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-mark" aria-hidden="true">404</div>
      <p className="eyebrow">PAGE NOT FOUND</p>
      <h1>This page isn&apos;t in your vault.</h1>
      <p className="not-found-copy">
        The link may be outdated, or the page may have moved. Head back to your library and keep creating.
      </p>
      <div className="not-found-actions">
        <Link className="button button-lime" href="/library">
          <ArrowLeft size={16} aria-hidden="true" /> Back to library
        </Link>
        <Link className="button button-ghost" href="/saved">
          <Search size={16} aria-hidden="true" /> Browse saved
        </Link>
      </div>
    </main>
  );
}
