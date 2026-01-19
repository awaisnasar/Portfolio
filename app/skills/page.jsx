"use client";
import { motion } from "framer-motion";

export default function Skills() {
  const frontend = [
    "HTML", "CSS", "JavaScript", "React.js", "Next.js",
    "Tailwind CSS", "Framer Motion", "Material UI"
  ];

  const aiml = ["Python", "Data Analysis", "Pandas", "NumPy", "Machine Learning"];

  return (
    <section className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl font-bold text-center text-gray-800"
        >
          My <span className="text-blue-600">Skills</span>
        </motion.h2>

        <p className="text-center text-gray-600 mt-3">
          Technologies I use to craft responsive, intelligent, and modern applications.
        </p>

        {/* Skill Categories */}
        <div className="mt-12 grid md:grid-cols-2 gap-8">

          {/* Frontend */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-white shadow-md p-6 rounded-xl hover:shadow-xl"
          >
            <h3 className="text-2xl font-semibold text-blue-600 mb-3">Frontend</h3>
            <ul className="space-y-2 text-gray-700">
              {frontend.map((skill, index) => (
                <motion.li
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-1 bg-gray-100 rounded-md"
                >
                  {skill}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* AI / ML */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-white shadow-md p-6 rounded-xl hover:shadow-xl"
          >
            <h3 className="text-2xl font-semibold text-red-600 mb-3">AI / ML</h3>
            <ul className="space-y-2 text-gray-700">
              {aiml.map((skill, index) => (
                <motion.li
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-1 bg-gray-100 rounded-md"
                >
                  {skill}
                </motion.li>
              ))}
            </ul>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
