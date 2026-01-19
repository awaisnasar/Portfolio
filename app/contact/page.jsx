// "use client";
// import { motion } from "framer-motion";
// import "./globals.css";

// export default function Contact() {
//   return (
//     <section id="contact" className="min-h-screen bg-gray-50 py-16 px-6">
//       <div className="max-w-6xl mx-auto">
        
//         {/* Title */}
//         <motion.h2
//           initial={{ opacity: 0, y: -40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-4xl font-bold text-center text-gray-800"
//         >
//           Contact <span className="text-blue-600">Me</span>
//         </motion.h2>

//         <p className="text-center text-gray-600 mt-3 text-lg">
//           Feel free to contact me for projects, collaborations or queries!
//         </p>

//         {/* Contact Form */}
//         <motion.form
//           initial={{ opacity: 0, scale: 0.8 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.6 }}
//           className="mt-12 bg-white shadow-xl rounded-2xl p-8 max-w-3xl mx-auto border border-gray-200"
//         >
//           <div className="grid md:grid-cols-2 gap-6">
//             <input
//               type="text"
//               placeholder="Your Name"
//               className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-600"
//             />

//             <input
//               type="email"
//               placeholder="Your Email"
//               className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-600"
//             />
//           </div>

//           <textarea
//             rows="5"
//             placeholder="Your Message"
//             className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-600 w-full mt-6"
//           ></textarea>

//           <button
//             type="submit"
//             className="mt-6 w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition"
//           >
//             📩 Send Message
//           </button>
//         </motion.form>
//       </div>
//       {/* Google Map */}
//       <motion.div
//         className="mapContainer"
//         initial={{ opacity: 0, scale: 0.95 }}
//         whileInView={{ opacity: 1, scale: 1 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.6 }}
//       >
//         <iframe
//           src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3427.0014014873377!2d73.4354967!3d30.802595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3922a7a2536b9c55%3A0x41a2fa220b2a7007!2seFAIDA%20Technologies!5e0!3m2!1sen!2s!4v1751644783472!5m2!1sen!2s"
//           width="100%"
//           height="400"
//           style={{ border: 0 }}
//           allowFullScreen=""
//           loading="lazy"
//           title="map"
//         ></iframe>
//         <h5 className={mapTitle}>
//           NexGen IT Traning & College (NexGen Development)
//         </h5>
//         <p>
//           NexGen IT Traning & College, Rehan Akbar Plaza, Benazir Rd, near Mehr
//           Petrol Pump, Okara, 56300, Pakistan
//         </p>
//       </motion.div>
//     </section>

//   );
// }

"use client";
import { motion } from "framer-motion";
import { IoMdMail } from "react-icons/io";

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen bg-gray-50 py-16 px-6 flex flex-col items-center justify-center">
      <div className="max-w-3xl text-center">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-gray-800"
        >
          Contact <span className="text-blue-600">Me</span>
        </motion.h2>

        <p className="mt-3 text-gray-600 text-lg">
          Feel free to send me a message! Click the button below to email me directly.
        </p>

        {/* Mail Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mt-12"
        >
          <a
       href="mailto:awaisnasar5255@gmail.com" 
       className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg transition transform hover:-translate-y-1"
       >
      <IoMdMail className="mr-2 text-xl" /> Send Me an Email
        </a>

        </motion.div>
      </div>
      {/* Google Map */}
      <motion.div
        className="mapContainer"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3427.0014014873377!2d73.4354967!3d30.802595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3922a7a2536b9c55%3A0x41a2fa220b2a7007!2seFAIDA%20Technologies!5e0!3m2!1sen!2s!4v1751644783472!5m2!1sen!2s"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          title="map"
        ></iframe>

        <h5 className="mapTitle">
  Hello, I am Awais Nasar – a web developer passionate about crafting intelligent and interactive applications
</h5>

<p>
  I create digital experiences that are both functional and visually appealing. 
  <br />
  Operating from Okara, Pakistan, I am always excited to connect with like-minded professionals and contribute to innovative projects.
</p>

      </motion.div>
    </section>
  );
}
