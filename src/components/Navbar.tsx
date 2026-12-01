import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      aria-label="Main navigation"
      className="border-b border-gray-200 bg-white"
    >
      <div className="mx-auto flex max-w-4xl gap-6 px-6 py-4">
        <Link href="/" className="font-medium text-gray-700 hover:text-blue-600">
          Home
        </Link>
        <Link
          href="/add"
          className="font-medium text-gray-700 hover:text-blue-600"
        >
          Add Application
        </Link>
      </div>
    </nav>
  );
}
