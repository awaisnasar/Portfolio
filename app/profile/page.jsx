"use client";
import { motion } from "framer-motion";
import { GiArchiveResearch } from "react-icons/gi";
import { AiFillEdit } from "react-icons/ai";
import { FaGraduationCap } from "react-icons/fa";


export default function about() {
  return (
    <section id="about" className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">

        {/* TOP CARD: Profile + Short Intro (same style as Home) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full bg-white/80 backdrop-blur-lg shadow-xl rounded-xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-8"
        >
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2"
          >
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              About <span className="text-blue-600">Me</span>
            </h1>

            <p className="mt-4 text-gray-700 text-lg">
              Hi, I am <span className="font-semibold text-blue-600">Awais Nasar</span> — a web developer and AI/ML enthusiast. I enjoy building modern, interactive, and intelligent web applications that solve real-world problems.
            </p>

            <p className="mt-3 text-gray-600 italic">
              I love turning complex ideas into simple, beautiful and functional digital experiences. I am always learning and keeping up with the latest in AI & Data Science.
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9}}
            className="md:w-1/2 flex justify-center"
          >
            <img
              src="/awais.png"
              alt="Awais Nasar"
              className="w-44 h-44 md:w-56 md:h-56 rounded-full shadow-xl object-cover border-4 border-white"
            />
          </motion.div>
        </motion.div>

        {/* ---- STEP-BY-STEP SECTIONS ---- */}

        {/* Step 1 - Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 bg-white shadow-md rounded-xl p-6"
        >
          <h2 className="text-2xl font-bold text-gray-800">Step 1 — Introduction</h2>
          <p className="mt-3 text-gray-700">
            I’m focused on building quality web apps and learning Data Science & AI. I combine frontend skills with data-driven thinking to create smarter user experiences.
          </p>
        </motion.div>

        {/* Step 2 - Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.05 }}
          className="mt-6 bg-white shadow-md rounded-xl p-6"
        >
          <h2 className="text-2xl font-bold text-gray-800">Step 2 — Education</h2>
          <ul className="mt-3 text-gray-700 space-y-2 text-sm">
      <li className="flex gap-2">
    <FaGraduationCap className="mt-1" />
     Completed Intermediate (ICS) with Computer Science.
      </li>

     <li className="flex gap-2">
    <AiFillEdit className="mt-1" />
    Currently pursuing <b>BSDS (Bachelor in Data Science)</b> with focus on
    <span className="text-blue-600 font-semibold"> AI & Machine Learning</span>.
     </li>

     <li className="flex gap-2">
    <GiArchiveResearch className="mt-1" />
    Actively researching ML algorithms and practicing Python libraries (NumPy, pandas, scikit-learn).
     </li>
       </ul>

        </motion.div>

        {/* Step 3 - Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-6 bg-white shadow-md rounded-xl p-6"
        >
          <h2 className="text-2xl font-bold text-gray-800">Step 3 — Skills</h2>

          <div className="mt-4 grid sm:grid-cols-2 gap-4 text-gray-700">
            <div>
              <h3 className="font-semibold">Frontend</h3>
              <p className="text-sm">HTML, CSS (Tailwind), JavaScript, React, Next.js</p>
            </div>
            <div>
              <h3 className="font-semibold">Data & AI</h3>
              <p className="text-sm">Python basics, pandas, NumPy, ML concepts, exploring TensorFlow / PyTorch</p>
            </div>
            <div>
              <h3 className="font-semibold">Tools</h3>
              <p className="text-sm">Git, VSCode, Chrome DevTools</p>
            </div>
            <div>
              <h3 className="font-semibold">Soft Skills</h3>
              <p className="text-sm">Problem solving, research mindset, continuous learning</p>
            </div>
          </div>
        </motion.div>

        {/* Step 4 - Passion & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-6 bg-white shadow-md rounded-xl p-6 text-center"
        >
          <h2 className="text-left text-2xl font-bold text-gray-800">Step 4 — What I’m Building</h2>
          <p className="mt-3 text-gray-700">
            I’m building web apps that integrate intelligent features — think small ML-infused tools, dashboards and smart UIs. I enjoy turning data into interactive experiences.
          </p>

          <div className="mt-6 flex justify-center gap-4">
            <a
              href="/projects"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
            >
               View Projects
            </a>
            <a
              href="/contact"
              className="px-5 py-2 border border-blue-600 text-blue-600 hover:bg-blue-50 rounded-lg font-semibold transition"
            >
               Contact Me
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
