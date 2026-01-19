"use client";
import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      name: "Portfolio Website",
      desc: "A personal portfolio website built with Next.js and Tailwind.",
      link: "#",
    },
    {
      name: "Cofee App",
      desc: "Modern Cofee app using JavaScript, HTML, and CSS.",
      link: "https://cofee-web-kywd-git-main-awaisnasars-projects.vercel.app/",
    },
    {
      name: "Gym Website",
      desc: "A modern gym website built with Next.js and Tailwind CSS.",
      link: "https://gym-pg2y.vercel.app/",
    },
    {
      name: "Weather App",
      desc: "A simple weather application that fetches real-time weather data using an external API.",
      link: "https://weather-api-one-tan.vercel.app/", // 👈 Apna link yaha paste karo
    },
  ];

  return (
    <section className="min-h-screen from-gray-50 to-gray-200 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl font-bold text-center text-gray-800"
        >
          My <span className="text-blue-600">Projects</span>
        </motion.h2>

        <p className="text-center text-gray-600 mt-3 text-lg">
          Best work samples using Web Development & AI Tools.
        </p>

        {/* Project Cards */}
        <div className="mt-12 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.6, type: "spring" }}
              className="group relative bg-white/70 backdrop-blur-md rounded-2xl border border-gray-200 shadow-lg p-6 hover:shadow-[0_10px_40px_rgba(0,0,0,0.15)] transition"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"></div> 

              <h3 className="text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition duration-300 mb-2">
                {project.name}
              </h3>
              <p className="text-gray-600 mb-4">{project.desc}</p>

              <a
                href={project.link}
                target="_blank"
                className="inline-block px-5 py-2.5 font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md hover:shadow-xl transition-all duration-300"
              >
                 View Project
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
