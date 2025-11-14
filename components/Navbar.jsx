/** @format */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import Cookies from "js-cookie";


import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useCartStore } from "@/store/cartStore";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const { cart, favorite } = useCartStore();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsub();
  }, []);

  // signOut
  const handleLogout = async () => {
    try {
      await signOut(auth);
      Cookies.remove("auth_token");

    } catch (error) {}
  };

  return (
    <nav className="bg-gray-200 dark:bg-gray-900 fixed w-full z-20 top-0 left-0 border-b border-gray-300 dark:border-gray-700 shadow-sm ">
      <div className="container flex flex-wrap items-center justify-between mx-auto p-4 ">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center space-x-3 rtl:space-x-reverse"
        >
          <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
            E-<span className="text-blue-500">Commerce</span>
          </span>
        </Link>

        {/* Toggle Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-600 rounded-lg md:hidden hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
          aria-controls="navbar-default"
          aria-expanded={menuOpen}
        >
          <svg
            className="w-6 h-6"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex md:items-center md:space-x-8 rtl:space-x-reverse">
          <Link
            href="/"
            className="text-gray-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-500"
          >
            Products
          </Link>

          <Link
            href="/cart"
            className="text-gray-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-500 relative"
          >
            Cart
            {cart.length > 0 ? (
              <span className="absolute font-bold text-xs text-blue-600 -right-4 -top-4  bg-white rounded-full text-center border border-blue-600 flex items-center justify-center p-0.5 w-5 h-5">
                {cart.length}
              </span>
            ) : (
              ""
            )}
          </Link>
          {user ? (
            <Link
              href="/wishlist"
              className=" relative text-gray-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-500"
            >
              Wishlist
              {favorite.length > 0 ? (
                <span className="absolute font-bold text-xs text-blue-600 -right-4 -top-4  bg-white rounded-full text-center border border-blue-600 flex items-center justify-center p-0.5 w-5 h-5">
                  {favorite.length}
                </span>
              ) : (
                ""
              )}
            </Link>
          ) : (
            ""
          )}
          <Link
            href="/about"
            className="text-gray-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-500"
          >
            About
          </Link>

          {/* If User */}
          {user ? (
            <div className="flex gap-4 items-center">
              <Link href={"/profile"} className="border px-2 py-1 rounded border-gray-600  hover:border-blue-600 ">
                Welcome,{" "}
                <span className="text-blue-500 font-bold">
                  {user.displayName || user.email}
                </span>
              </Link>
              <button
                onClick={handleLogout}
                className="block text-orange-700 font-bold cursor-pointer  hover:text-blue-700 dark:hover:text-blue-500"
              >
                Log out
              </button>
            </div>
          ) : (
            <Link
              href={"/auth"}
              className="block text-gray-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-500"
            >
              Log in
            </Link>
          )}

          <ThemeToggle />
        </div>
      </div>

      {/* Mobile Menu (Slide from Right) */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-gray-200 dark:bg-gray-800 shadow-lg transform transition-all duration-300 ease-in-out z-30
        ${menuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}
      `}
      >
        <div className="flex justify-between items-center p-4 border-b dark:border-gray-700">
          <span className="text-xl font-semibold dark:text-white">Menu</span>
          <button
            onClick={() => setMenuOpen(false)}
            className="text-gray-600 dark:text-gray-400 hover:text-red-500"
          >
            ✕
          </button>
        </div>
        <ul className="flex flex-col space-y-4 p-4">
          <li>
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="block text-gray-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-500"
            >
              Products
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="block text-gray-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-500"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/cart"
              onClick={() => setMenuOpen(false)}
              className=" relative block text-gray-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-500"
            >
              Cart
              {cart.length > 0 ? (
                <span className="absolute font-bold text-xs text-blue-600  left-10 top-0  bg-white rounded-full text-center border border-blue-600 flex items-center justify-center p-0.5 w-5 h-5">
                  {cart.length}
                </span>
              ) : (
                ""
              )}
            </Link>
          </li>
          <li>
            <Link
              href="/wishlist"
              onClick={() => setMenuOpen(false)}
              className=" relative block text-gray-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-500"
            >
              Wishlist
              {favorite.length > 0 ? (
                <span className="absolute font-bold text-xs text-blue-600  left-16 top-0  bg-white rounded-full text-center border border-blue-600 flex items-center justify-center p-0.5 w-5 h-5">
                  {favorite.length}
                </span>
              ) : (
                ""
              )}
            </Link>
          </li>

          <li>
            {/* If User */}
            {user ? (
              <div className="flex flex-col gap-4 items-start">
                <Link href={"/profile"} className="border px-2 py-1 rounded border-gray-600 hover:border-blue-600">
                  Welcome,{" "}
                  <span className="text-blue-500 font-bold">
                    {user.displayName || user.email}
                  </span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="block text-orange-700 font-bold cursor-pointer  hover:text-blue-700 dark:hover:text-blue-500"
                >
                  Log out
                </button>
              </div>
            ) : (
              <Link
                href={"/auth"}
                className="block text-gray-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-500"
              >
                Log in
              </Link>
            )}
          </li>
          <li>
            <ThemeToggle />
          </li>
        </ul>
      </div>

      {/* Overlay */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-[rgba(0,0,0, .3)] bg-opacity-50 z-20 backdrop-blur-sm transition-opacity"
        ></div>
      )}
    </nav>
  );
}
