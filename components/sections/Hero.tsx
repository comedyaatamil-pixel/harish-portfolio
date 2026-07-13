"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
  className="hero-grid relative min-h-screen bg-[#050816] text-white overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-40 right-20 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-8 pt-36 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-blue-400 font-semibold mb-4">
            👋 Hello, I'm
          </p>

          <h1 className="text-6xl lg:text-8xl font-black leading-none">
            Harish
          </h1>

         <p className="mt-6 text-2xl text-blue-400 font-semibold">
  UI/UX Designer • Frontend Developer • Freelancer
</p>

          <p className="mt-8 text-gray-400 text-lg leading-8 max-w-xl">
            I create beautiful websites, modern interfaces,
            and user experiences that help businesses grow.
          </p>

          <div className="flex gap-6 mt-12">
 <a
  href="#projects"
  className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-blue-700 hover:scale-105"
>
  View Projects
</a>
            <a
              href="/projects/resume.docx"
              download
              className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-black transition"
            >
              Download CV
            </a>
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center relative"
        >
          <div className="absolute w-96 h-96 bg-blue-500/30 blur-[120px] rounded-full" />

          <Image
            src="/images/harish.jpg"
            alt="Harish"
            width={420}
            height={420}
            className="rounded-3xl border border-white/10 relative"
          />
        </motion.div>

      </div>
    </section>
  );
}