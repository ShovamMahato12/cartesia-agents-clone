import Navbar from "./Component/layout/navbar";
import Hero from "./Component/sections/Hero";
import Features from "./Component/sections/Features";
import UseCases from "./Component/sections/UseCases";
import TrustedBy from "./Component/sections/TrustedBy";
import CTA from "./Component/sections/CTA";
import GetStarted from "./Component/sections/GetStarted";
import Contact from "./Component/sections/Contact";
import Footer from "./Component/footer/footer";
import Line from "./Component/ui/line";   

import React from "react";


export default function App() {
  return (
    <div className="bg-[#181818] text-white overflow-x-hidden ">
    <Navbar />

      <div className="border border-white/10 max-w-7xl mx-auto">
      <Hero />
      <Features />
      <Line />
      <UseCases />
      <Line />
      <TrustedBy />
      <Line />
      <CTA />
      <GetStarted />
      <Line />
      <Contact />
      </div>
      <Footer />
    </div>
  );
}


