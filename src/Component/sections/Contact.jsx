import React from "react";
import BlueArcOrb from "../ui/BlueArcOrb";
import Blurorb from "../ui/BlurOrb";

export default function CTA() {
  return (
    <section className="relative text-white overflow-hidden">




      <div className="absolute inset-0 flex justify-center z-0 pointer-events-none">
        <div className="mt-[-190px] scale-[1.5]">
          <Blurorb />
        </div>
      </div>


      <div className="max-w-7xl mx-auto pb-40 mt-[-160px]">

        {/* TOP decorative grid line (subtle) */}
        <div className="absolute top-0 left-0 right-0 h-px bg-white/10" />

        {/* Circle placeholder area */}
        <div className="relative h-[260px] flex items-center justify-center mb-16">

          <div className="w-[420px] h-[200px]" />
        </div>

        {/* Content */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-[48px] md:text-5xl font-medium mb-6">
            Ready to build?
          </h2>

          <p className="text-[#F5F3EFB3] text-[18px] mb-10">
            Generate intelligent, fluid conversational agents for just
            <br className="hidden sm:block" />
            $0.06/minute on any plan.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-6 py-3 rounded-full bg-[#F5F3EF] text-black font-medium hover:bg-gray-200 transition">
              Read the docs
            </button>

            <button className="px-6 py-3 rounded-full bg-[#343436] text-[#FFFFFFE6]  hover:bg-white/20 transition">
              Contact us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
