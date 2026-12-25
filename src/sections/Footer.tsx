import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black py-8 text-center">
      <Link
        href="/terms-of-service/"
        className="text-sm text-gray-300 hover:text-white hover:underline"
      >
        Terms &amp; Conditions
      </Link>
    </footer>
  );
}
