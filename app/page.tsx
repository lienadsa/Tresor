'use client'
import Image from "next/image";
import { useEffect, useState } from "react";

const pictures = ["/building.jpeg", "/office.jpg", "/forex.png" , "/jet.jpg" ];



export default function Home() {

 
 const [count, setCount] = useState(0);

   useEffect(() => {
    const interval = setInterval(() => {
      console.log(pictures.length);

      setCount((prev) => (prev + 1) % pictures.length);
    }, 6000);

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">
      

      {/* Background Image 
        */}
            <Image
        src={pictures[count]}
        alt="Background"
        fill
        priority
        className="object-cover -z-10" 
      /> 
 
  
      

      
      <div className="absolute inset-0 bg-black/40 -z-10" />

      
      <nav className="fixed top-0 left-0 w-full z-50">
        
          <div className="flex items-center justify-around border-white/10 bg-white/5 backdrop-blur-xl px-8 py-4 shadow-2xl" style={{ width: "100vw" }}>

            {/* Logo */}
            <h1 className="text-3xl font-light tracking-[0.3em] text-white">
              TRESOR
            </h1>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-10">
              <a
                href="#about"
                className="text-white/80 hover:text-white transition duration-300"
              >
                WHO WE ARE
              </a>

              <a
                href="#projects"
                className="text-white/80 hover:text-white transition duration-300"
              >
                WHAT WE DO
              </a>

              <a
                href="#contact"
                className="text-white/80 hover:text-white transition duration-300"
              >
                MEDIA
              </a>

              <a
                href="#contact"
                className="text-white/80 hover:text-white transition duration-300"
              >
                CAREERS
              </a>
              <a
                href="#contact"
                className="text-white/80 hover:text-white transition duration-300"
              >
                CONTACT
              </a>
            </div>

            
            <button className="rounded-md bg-white px-6 py-2 text-black font-medium hover:bg-gold  transition duration-300">
              Let's Talk
            </button>
          </div>
        
      </nav>

    </div>
  );
}