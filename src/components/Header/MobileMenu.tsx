"use client";

import { useState } from "react";
import Link from "next/link";

interface MobileMenuProps {
  links: Array<{ label: string; href: string }>;
}

const MobileMenu = ({ links }: MobileMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-300 hover:text-white focus:outline-none cursor-pointer"
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
            {isOpen ? (
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M18.278 16.864a1 1 0 01-1.414 1.414l-4.829-4.828-4.828 4.828a1 1 0 01-1.414-1.414l4.828-4.829-4.828-4.828a1 1 0 011.414-1.414l4.829 4.828 4.828-4.828a1 1 0 111.414 1.414l-4.828 4.829 4.828 4.828z"
              />
            ) : (
              <path
                fillRule="evenodd"
                d="M4 5h16a1 1 0 010 2H4a1 1 0 110-2zm0 6h16a1 1 0 010 2H4a1 1 0 010-2zm0 6h16a1 1 0 010 2H4a1 1 0 010-2z"
              />
            )}
          </svg>
        </button>
      </div>

      {isOpen && (
        <nav className="absolute top-full left-0 w-full bg-gray-800 border-t border-gray-700 md:hidden z-50">
          <ul className="flex flex-col space-y-3 p-4 font-medium">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block hover:text-blue-400"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* أزرار الدخول والتسجيل للموبايل */}
          <div className="flex flex-col space-y-3 p-4">
            <Link
              href="/login"
              className="px-4 py-2 text-center bg-blue-600 rounded hover:bg-blue-700 transition-colors duration-200"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 text-center bg-green-600 rounded hover:bg-green-700 transition-colors duration-200"
              onClick={() => setIsOpen(false)}
            >
              Register
            </Link>
          </div>
        </nav>
      )}
    </>
  );
};

export default MobileMenu;
