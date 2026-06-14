import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-gray-300 p-4 flex space-x-4">
        <Link href="/" className="text-gray-700 hover:text-gray-900">
          Home
        </Link>
        <Link href="/products" className="text-gray-700 hover:text-gray-900">
          Products
        </Link>
        <Link href="/login" className="text-gray-700 hover:text-gray-900">
          Login
        </Link>
        <Link href="/register" className="text-gray-700 hover:text-gray-900">
          Register
        </Link>
      </nav>
    </div>
  );
}
