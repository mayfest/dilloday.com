import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mx-auto w-[88%] max-w-[1120px] border-t border-white/25 py-6 text-center">
      <Link
        href="/terms-of-service/"
        className="text-sm text-[#fdadd9] underline-offset-4 hover:underline"
      >
        Terms &amp; Conditions
      </Link>
    </footer>
  );
}
