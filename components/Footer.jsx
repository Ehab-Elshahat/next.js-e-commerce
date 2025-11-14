/** @format */

// components/Footer.jsx
"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 mt-aut">
      <div className="max-w-6xl mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo / Title */}
        <Link href={'/'} className="text-lg font-semibold tracking-wide">
          Next<span className="text-blue-500">Store</span>
        </Link>

      

        {/* Copyright */}
        <p className="text-sm text-center md:text-right">
          © {new Date().getFullYear()} NextStore. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
