"use client";
import { useSelector, useDispatch } from "react-redux";
import { toggleMenu } from "../store/slices/menuSlice";


export default function Sidebar() {
  const menu = useSelector((state) => state.menu.isOpen);
  const dispatch = useDispatch();

  if (!menu) return null;

  return (
    <div className="fixed top-0 left-0 w-full h-full bg-black/50 z-40">
      <div className="w-1/2 bg-white h-full p-5 shadow-xl">

        <button
          onClick={() => dispatch(toggleMenu())}
          className="text-2xl mb-10 text-gray-700"
        >
          ✕
        </button>

        <ul className="space-y-4 text-lg text-gray-800 font-medium">
          <li><a href="/" onClick={() => dispatch(toggleMenu())}>Home</a></li>
          <li><a href="/about" onClick={() => dispatch(toggleMenu())}>About</a></li>
          <li><a href="/skills" onClick={() => dispatch(toggleMenu())}>Skills</a></li>
          <li><a href="/projects" onClick={() => dispatch(toggleMenu())}>Projects</a></li>
          <li><a href="/contact" onClick={() => dispatch(toggleMenu())}>Contact</a></li>
        </ul>

      </div>
    </div>
  );
}
