import CartesiaOrb from "./Cartesiaorb";
import React from "react";
const Hero = () => {
  return (
    // Add the gradient to the main section to control the background visibility
    <section className="relative min-h-screen text-white overflow-hidden">
      
      <div className="pt-15 text-center max-w-3xl mx-auto">
        <h1 className="text-[56px] text-[#F5F3EF] ">
          <p>The modern voice agent </p>
          <p className="mt-[-30px]">development platform</p>
        </h1>

        <p className="mt-[-3] text-[#F5F3EfB3] text-[18px] ">
         Line is a code-first ecosystem to get from zero—to your 
        </p>
        <p className="text-[#F5F3EfB3] text-[18px]">first agent—to your best agent, in record time.</p>

        <div className="mt-8 flex justify-center gap-4">
          <button className="px-6 py-3 bg-[#F5F3EF] text-[#181818] rounded-full text-[15px] font-[var(--font-inter)]">
            Build now
          </button>
          <button className="px-6 py-3 border border-gray-600 rounded-full text-[15px] bg-[#343436] pacity-50 hover:text-white hover:opacity-80 transition">
            Read the docs
          </button>
        </div>
      </div>

      <div className=" flex justify-center">
        <CartesiaOrb />
      </div>
      <p className="text-sm tracking-widest text-cyan-400 uppercase pl-10">
        WAYS TO GET STARTED</p>

    </section>
  );
};

export default Hero;
