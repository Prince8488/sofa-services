"use client"

import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="text-center py-20 bg-gray-100">

      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-bold"
      >
        Premium Sofa Repair & Cleaning
      </motion.h1>

      <p className="mt-6 text-lg">
        Bring your sofa back to life with professional repair,
        upholstery and deep cleaning services.
      </p>

      <button className="mt-8 bg-black text-white px-6 py-3 rounded-xl">
        Get Free Quote
      </button>

    </section>
  )
}