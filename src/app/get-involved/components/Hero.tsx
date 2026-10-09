'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="container px-4 mx-auto text-center"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-black">
          Get Involved with IFIA Bharat
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
        IFIA Bharat offers diverse opportunities for individuals and organizations to engage with our mission of fostering innovation and entrepreneurship across India. Whether you’re an innovator, investor, corporate, mentor, or part of an academic institution, there’s a way for you to contribute and benefit. Here’s how you can get involved:

        </p>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:4rem_4rem]" />
    </section>
  )
}

