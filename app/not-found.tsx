import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="not-found">
      <h1>
        This room hasn&apos;t been built yet.
        <br />
        Keep walking.
      </h1>
      <Link href="/">Return to The Clearing</Link>
    </div>
  );
}
