import Link from "next/link";
import MobileMenu from "./MobileMenu";
import navLinks from "@/constants/navLinks";

const Header = () => {

  return (
    <header className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center p-4 relative">
        <div className="text-xl font-bold tracking-wide">
          <Link href="/" className="hover:text-blue-400 transition-colors">
            My App
          </Link>
        </div>
        <nav className="hidden md:flex">
          <ul className="flex space-x-6 font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="hover:text-blue-400 transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden md:flex space-x-4">
          <Link
            href="/login"
            className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700 transition-colors duration-200"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 bg-green-600 rounded hover:bg-green-700 transition-colors duration-200"
          >
            Register
          </Link>
        </div>
        <MobileMenu links={navLinks} />
      </div>
    </header>
  );
};

export default Header;
