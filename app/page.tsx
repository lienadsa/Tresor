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
    
    <div>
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
      <div style= {{paddingTop: "500px"}} className="flex flex-col items-center justify-center min-h-screen text-center px-4">
        <h1 className="text-4xl font-bold text-white mb-4 headline">A Cutting Edge Multi-Scope</h1>
        <h1 className="text-4xl font-bold text-white mb-4 headline">Investment Management Firm</h1>
        
      </div>
      

    </div>
    <div className= "flex flex-row justify-start bg-white/100" style={{width: "100vw" , height: "250px"}}>
      <div style={{height: "250px" , width: "fit-content" , padding: "30px 50px 20px 50px"}} className="bg-white/70 "><h1 className="text-2xl font-bold text-black headline" style={{fontSize: "72px"}}>₦2.4 Billion</h1><h1 style={{fontSize: "27px"}} className="text-xl font-medium text-black headline">In Assets Under Management</h1></div>
      <div style={{width: "3px" , height: "230px" , backgroundColor: "black" , marginTop: "10px" , marginBottom: "10px"}}></div>
      <div style={{height: "250px" , width: "fit-content" , padding: "30px 50px 20px 50px"}} className="bg-white/70"><h1 className="text-2xl font-bold text-black headline" style={{fontSize: "72px"}}>₦6.1 Billion</h1><h1 style={{fontSize: "27px"}} className="text-xl font-medium text-black headline">Invested</h1></div>
      <div style={{width: "3px" , height: "230px" , backgroundColor: "black" , marginTop: "10px" , marginBottom: "10px"}}></div>
      <div style={{height: "250px" , width: "fit-content" , padding: "30px 50px 20px 50px"}} className="bg-white/70"><h1 className="text-2xl font-bold text-black headline" style={{fontSize: "72px"}}>100+</h1><h1 style={{fontSize: "27px"}} className="text-xl font-medium text-black headline">Private and Institutional</h1><h1 style={{fontSize: "27px"}} className="text-xl font-medium text-black headline">Investors</h1></div>
      <div style={{width: "3px" , height: "230px" , backgroundColor: "black" , marginTop: "10px" , marginBottom: "10px"}}></div>
      <div style={{height: "250px" , width: "fit-content" , padding: "15px 50px 20px 50px"}} className="bg-white/70 flex flex-row justify-around">
      <div style={{padding: "20px"}} className="flex flex-col flex-start"><h1 className="text-2xl text-black headline" style={{fontSize: "25px" , fontWeight: "900"}}>Exchange Symbol</h1><h1 className="text-2xl font-semibold text-black headline" style={{fontSize: "25px"}}>SPX500</h1><h1 className="text-2xl font-semibold text-black headline" style={{fontSize: "25px"}}>NGX30</h1><h1 className="text-2xl font-semibold text-black headline" style={{fontSize: "25px"}}>NGN/USD</h1><h1 className="text-2xl font-semibold text-black headline" style={{fontSize: "25px"}}>NGN/BTC</h1></div>
      <div style={{padding: "20px"}} className="flex flex-col flex-start"><h1 className="text-2xl font-bold text-black headline" style={{fontSize: "25px" , fontWeight: "900"}}>Current Price</h1><h1 className="text-2xl font-semibold text-black headline" style={{fontSize: "25px"}}>₦10.2m</h1><h1 className="text-2xl font-semibold text-black headline" style={{fontSize: "25px"}}>₦8.8k</h1><h1 className="text-2xl font-semibold text-black headline" style={{fontSize: "25px"}}>$0.0069</h1><h1 className="text-2xl font-semibold text-black headline" style={{fontSize: "25px"}}>$0.000120</h1></div>
      <div style={{padding: "20px"}} className="flex flex-col flex-start"><h1 className="text-2xl font-bold text-black headline" style={{fontSize: "25px" , fontWeight: "900"}}>YTD Return</h1><h1 className="text-2xl font-semibold text-black headline" style={{fontSize: "25px"}}>9.1%</h1><h1 className="text-2xl font-semibold text-black headline" style={{fontSize: "25px"}}>54%</h1><h1 className="text-2xl font-semibold text-black headline" style={{fontSize: "25px"}}>6.4%</h1><h1 className="text-2xl font-semibold text-black headline" style={{fontSize: "25px"}}>45%</h1></div>
      </div>
      
      
      </div>
      
    </div>
  );
}