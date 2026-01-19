"use client";
import { useDispatch } from "react-redux";
import { toggleMenu } from "../store/slices/menuSlice";



export default function Header() {
  const dispatch = useDispatch();

  return (
    <header className="w-full shadow-sm bg-white sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto flex justify-between items-center px-4 py-3">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-green-600 cursor-pointer select-none flex items-center gap-2">
    <span className="text-gray-700">&lt;/&gt;</span>

    <span className="text-[#7b6ea2]">
    Awais<span className="text-gray-900">Dev</span>
    </span>
      </h1>

        {/* Navbar Links (Desktop Only) */}
        <ul className="hidden md:flex space-x-6 text-gray-700 font-semibold">
          <li><a href="/" className="hover:text-[#7b6ea2] transition">Home</a></li>
          <li><a href="/profile" className="hover:text-[#7b6ea2] transition">Profile</a></li>
          <li><a href="/skills" className="hover:text-[#7b6ea2] transition">Skills</a></li>
          <li><a href="/projects" className="hover:text-[#7b6ea2] transition">Projects</a></li>
          <li><a href="/contact" className="hover:text-[#7b6ea2] transition">Contact</a></li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => dispatch(toggleMenu())}
          className="md:hidden text-2xl text-gray-700 hover:text-[#7b6ea2] cursor-pointer transition"
        >
          ☰
        </button>

      </nav>
    </header>
  );
}
