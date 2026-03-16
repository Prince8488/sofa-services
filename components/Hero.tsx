"use client"

import { motion } from "framer-motion"

export default function Hero() {

  return (
    <section className="text-center py-24 bg-gray-100">

      <motion.h1
        initial={{opacity:0,y:40}}
        animate={{opacity:1,y:0}}
        className="text-5xl font-bold"
      >
        Bring Your Sofa Back To Life
      </motion.h1>

      <p className="mt-6 text-lg">
        Sofa Repair • Upholstery • Cleaning
      </p>

      <a
        href="#quote"
        className="bg-green-500 text-white px-6 py-3 mt-8 inline-block rounded-lg"
      >
        Get Quote
      </a>

    </section>
  )
}