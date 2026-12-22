import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold leading-tight">
        This coordinate is outside the field of view
      </h1>
      <p className="prose-body mt-4 max-w-md">
        The continuous field can be queried anywhere. This page sits outside its domain.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded bg-accent-solid px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-solid-hover"
        >
          Back home
        </Link>
        <Link
          href="/work"
          className="rounded border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent/50 hover:text-accent"
        >
          See the work
        </Link>
      </div>
    </div>
  );
}
