"use client"

import { motion } from "framer-motion"
import TerminalIntro from "../terminal/TerminalIntro"

export default function Hero() {

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center">

      <motion.h1
        initial={{ opacity:0, y:40 }}
        animate={{ opacity:1, y:0 }}
        transition={{ duration:1 }}
        className="text-6xl font-bold"
      >
        Ashwin Kumar JK
      </motion.h1>

      <motion.p
        initial={{ opacity:0 }}
        animate={{ opacity:1 }}
        transition={{ delay:0.5 }}
        className="mt-4 text-xl text-gray-500"
      >
        Full Stack Developer
      </motion.p>

      <div className="mt-12">
        <TerminalIntro/>
      </div>

    </section>
  )
}