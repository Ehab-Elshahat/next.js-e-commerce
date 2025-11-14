/** @format */
"use client";
import GoToHomeBtn from "@/components/GoToHomeBtn";
import { Store } from "lucide-react";
import Image from "next/image";
import React from "react";




function AboutPage() {
  return (
    <section className="">
      {/* Title page */}
      <div className="flex items-center gap-2 text-3xl text-blue-500 my-6 font-bold   dark:text-white">
        <Store />
        <h1>About Us</h1>
      </div>
      <div className="container mx-auto px-6 py-16 lg:py-24">
        {/* Hero */}
        <div className="grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
              About{" "}
              <span className="text-blue-600 dark:text-indigo-400">
                [E-Commerce]
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-6">
              We are a modern online marketplace bringing a wide selection of
              high-quality products across categories — from electronics to home
              essentials, fashion, beauty, and more. Our goal is to make
              shopping easy, reliable, and delightful.
            </p>

            <div className="flex gap-4 flex-wrap">
              <a
                href="/"
                className="inline-flex items-center px-5 py-3 bg-blue-500 text-white rounded-md shadow hover:bg-blue-600"
              >
                Shop Now
              </a>

              {/* <a
                href="/contact"
                className="inline-flex items-center px-5 py-3 border border-gray-200 dark:border-gray-700 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                Contact Us
              </a> */}
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md rounded-xl overflow-hidden shadow-lg">
              <img
                src="/about-hero.png"
                alt="About us"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">Our Mission</h3>
            <p className="text-gray-600 dark:text-gray-300">
              To offer high-quality products at fair prices, backed by fast
              delivery and exceptional customer service. We want every customer
              to feel confident and satisfied when shopping with us.
            </p>
          </div>

          <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">Our Vision</h3>
            <p className="text-gray-600 dark:text-gray-300">
              To become a trusted, customer-first destination where convenience,
              quality, and value meet — making everyday shopping better for
              everyone.
            </p>
          </div>
        </div>

        {/* What we offer */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">What We Offer</h2>

          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <li className="p-5 border rounded-lg bg-white dark:bg-gray-800 shadow-sm">
              <h4 className="font-semibold mb-2">Wide Product Range</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Curated selection across categories to meet your everyday needs.
              </p>
            </li>

            <li className="p-5 border rounded-lg bg-white dark:bg-gray-800 shadow-sm">
              <h4 className="font-semibold mb-2">Secure Checkout</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Safe payment methods and encryption to protect your data.
              </p>
            </li>

            <li className="p-5 border rounded-lg bg-white dark:bg-gray-800 shadow-sm">
              <h4 className="font-semibold mb-2">Fast Delivery</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Reliable shipping options and real-time tracking.
              </p>
            </li>

            <li className="p-5 border rounded-lg bg-white dark:bg-gray-800 shadow-sm">
              <h4 className="font-semibold mb-2">Customer Support</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Friendly, responsive support ready to help with anything you
                need.
              </p>
            </li>

            <li className="p-5 border rounded-lg bg-white dark:bg-gray-800 shadow-sm">
              <h4 className="font-semibold mb-2">Hassle-Free Returns</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Simple return policy to keep your shopping stress-free.
              </p>
            </li>

            <li className="p-5 border rounded-lg bg-white dark:bg-gray-800 shadow-sm">
              <h4 className="font-semibold mb-2">Quality Assurance</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Products inspected and tested to ensure they meet our quality
                standards.
              </p>
            </li>
          </ul>
        </div>

        {/* Our Values */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Our Values</h2>

          <div className="grid gap-6 sm:grid-cols-3">
            <div className="p-4 bg-white dark:bg-gray-800 border rounded-lg">
              <h5 className="font-semibold mb-2">Customer First</h5>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                We put customers' needs at the center of every decision.
              </p>
            </div>

            <div className="p-4 bg-white dark:bg-gray-800 border rounded-lg">
              <h5 className="font-semibold mb-2">Integrity</h5>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Honest policies and transparent communication.
              </p>
            </div>

            <div className="p-4 bg-white dark:bg-gray-800 border rounded-lg">
              <h5 className="font-semibold mb-2">Innovation</h5>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Constant improvement to serve you better.
              </p>
            </div>
          </div>
        </div>

        {/* Team & CTA */}
        <div className="mt-12 grid gap-8 lg:grid-cols-3 grid-cols-1  ">
          <aside className="p-6 bg-indigo-50 dark:bg-indigo-900/40 rounded-lg border ">
            <h4 className="font-semibold mb-2">Join Our Newsletter</h4>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              Get updates on new products, deals, and exclusive offers.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-4  flex-wrap justify-center"
            >
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              />
              <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md">
                Subscribe
              </button>
            </form>

            <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
              We respect your privacy. Unsubscribe anytime.
            </p>
          </aside>
        </div>

        {/* Footer CTA */}
        <div className="mt-16 text-center">
          <p className="mb-4 text-gray-600 dark:text-gray-300">
            Ready to explore our catalog?
          </p>
          <GoToHomeBtn text={"Visit Shop"} />
        </div>
      </div>
    </section>
  );
}

export default AboutPage;
