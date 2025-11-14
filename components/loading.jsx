/** @format */
"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Spinner Animation */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full shadow-lg"
      />

      {/* Brand Text */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-6 text-gray-700 dark:text-gray-300 text-lg font-medium tracking-wide"
      >
        Loading your store...
      </motion.p>
    </div>
  );
}
