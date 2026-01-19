"use client";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-1">

      {/* Footer Content */}
      <div className="max-w-6xl mx-auto py-14 px-6 grid md:grid-cols-3 gap-12">

        {/* 1. Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-300 text-sm">

     <li><a href="/" className="hover:text-gray-500">Home</a></li>
     <li><a href="/profile" className="hover:text-gray-500">Profile</a></li>
     <li><a href="/skills" className="hover:text-gray-500">Skills</a></li>
     <li><a href="/projects" className="hover:text-gray-500">Projects</a></li>
     <li><a href="/contact" className="hover:text-gray-500">Contact</a></li>

       </ul>

        </div>

        {/* 2. Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
          <ul className="space-y-2 text-gray-300 text-sm">

            <li className="flex items-center gap-2">
              <MdEmail className="text-gray-400 text-lg" />
              <a href="mailto:awaisnasar5255@gmail.com" className="hover:text-gray-500">
                awaisnasar@gmail.com
              </a>
            </li>

            <li>Phone: 
              <a href="tel:+923001234567" className="hover:text-gray-500 ml-1">
                +92 300 1234567
              </a>
            </li>

            <li>WhatsApp: 
              <a href="https://wa.me/+923001234567" target="_blank" className="hover:text-gray-500 ml-1">
                Chat Now
              </a>
            </li>

          </ul>
        </div>

        {/* 3. Social / Follow */}
        <div className="md:text-right text-left">
          <h3 className="text-lg font-semibold mb-4">Follow Me</h3>
          <p className="text-gray-400 text-sm mb-4">
            Stay connected for new work & updates.
          </p>

          <div className="flex md:justify-end gap-4 text-2xl">
            <Link href="https://github.com/awaisnasar" target="_blank" className="hover:text-gray-400"><FaGithub /></Link>
            <Link href="https://linkedin.com/" target="_blank" className="hover:text-gray-400"><FaLinkedin /></Link>
            <Link href="https://www.instagram.com/awais_nasar_?igsh=MTgzemd4ZG85dnBydQ==" target="_blank" className="hover:text-gray-400"><FaInstagram /></Link>
            <Link href="https://t.ly/A_U_y" target="_blank" className="hover:text-gray-400"><FaWhatsapp /></Link>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="bg-gray-950 text-center text-gray-500 text-sm py-4 border-t border-gray-800">
        © {new Date().getFullYear()} Awais Nasar. All Rights Reserved.
      </div>

    </footer>
  );
}
