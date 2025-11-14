/** @format */
'use client'
import Link from "next/link";
import React from "react";
import { usePathname } from "next/navigation";

function LayoutProfilePage({ children }) {
  const pathname = usePathname();
  console.log(pathname)

    const links = [
      { name: "Profile info", href: "/profile" },
      { name: "Orders", href: "/profile/order" },
      { name: "Wishlist", href: "/profile/wishlist" },
      { name: "Addresses", href: "/profile/addresses" },
    ];

  return (
    <section className="flex gap-5 min-h-[calc(100dvh-80px-92px)] bg-white dark:bg-gray-950 my-4">
      <aside className=" w-[300px]  min-h-100vh shadow-xl rounded p-4 border border-gray-200 dark:border-gray-700">
        <ul>
          {links.map((link) => {
            const isActive = pathname === link.href;

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block px-3 py-2 my-4 rounded-md ${
                    isActive
                      ? "bg-blue-600 text-white font-semibold"
                      : "dark:text-gray-200 text-gray-800 hover:bg-gray-300 dark:hover:bg-gray-600"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </aside>
      <div className=" w-[100%]  min-h-100vh shadow-xl rounded p-4 border border-gray-200 dark:border-gray-700">
        {children}
      </div>
    </section>
  );
}

export default LayoutProfilePage;


