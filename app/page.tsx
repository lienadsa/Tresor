import Image from "next/image";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <Image
        src="/building.jpeg"
        alt="Background"
        fill
        priority
        className="object-cover -z-10"
      />

      
      <div className="absolute inset-0 bg-black/40 -z-10" />

      
      <nav className="fixed top-0 left-0 w-full z-50">
        <div className="mx-auto max-w-7xl px-8 py-5">
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl px-8 py-4 shadow-2xl">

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
                About
              </a>

              <a
                href="#projects"
                className="text-white/80 hover:text-white transition duration-300"
              >
                Projects
              </a>

              <a
                href="#contact"
                className="text-white/80 hover:text-white transition duration-300"
              >
                Contact
              </a>
            </div>

            
            <button className="rounded-full bg-white px-6 py-2 text-black font-medium hover:scale-105 transition duration-300">
              Let's Talk
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}