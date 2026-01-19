"use client";
import MobileMenu from "./components/Sidebar";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { PiHandWavingDuotone } from "react-icons/pi";

export default function Home() {
  const router = useRouter();
  
  return (
    <>
      <MobileMenu />
      <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
        
        {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0 overflow-hidden -top-100">
       <img
        src="/img17.png"
        alt="Background"
        className="w-full h-full object-cover object-top filter blur-lg brightness-90"
       />
      </div>


        {/* CONTENT */}
        <motion.div
         initial={{ opacity: 0, y: 5 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.18, ease: "easeOut" }}
         className="relative z-10 text-center px-6 flex flex-col items-center justify-center"
        >

          {/* Heading */}
          <h1 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow-lg flex items-center gap-2">
           Hello <PiHandWavingDuotone className="text-[#222121] animate-bounce" />

          <br />
         <span className="text-[#bf2727]">I’m Awais Nasar</span>
          </h1>


          {/* Subtitle */}
          <p className="mt-4 text-lg md:text-2xl text-gray-900 drop-shadow-md">
            𝗪𝗲𝗹𝗰𝗼𝗺𝗲 𝘁𝗼 𝗺𝘆 𝗽𝗼𝗿𝘁𝗳𝗼𝗹𝗶𝗼! 𝗜'𝗺 𝗮 𝗪𝗲𝗯 𝗗𝗲𝘃𝗲𝗹𝗼𝗽𝗲𝗿 <br/> & 𝗔𝗜/𝗠𝗟 𝗘𝗻𝘁𝗵𝘂𝘀𝗶𝗮𝘀𝘁       
            𝗜 𝗯𝘂𝗶𝗹𝗱 𝗺𝗼𝗱𝗲𝗿𝗻, 𝗶𝗻𝘁𝗲𝗿𝗮𝗰𝘁𝗶𝘃𝗲 𝘄𝗲𝗯 𝗮𝗽𝗽𝗹𝗶𝗰𝗮𝘁𝗶𝗼𝗻𝘀
          </p>

          {/* BUTTON */}
          <div className="mt-10">
            <button
              onClick={() => router.push("/about")}
              className="cursor-pointer inline-block  px-8 py-4 bg-[#7F5AF0] hover:bg-[#6436cc] text-white font-semibold rounded-full shadow-lg transition transform hover:-translate-y-1"
            >
              Read More About Me
            </button >
          </div>
        </motion.div>
      </main>
    </>
  );
}
