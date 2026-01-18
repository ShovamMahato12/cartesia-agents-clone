import { useState } from "react";
import { motion } from "framer-motion";
import logo from "../../assets/logo.png";


const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full  ">
      
      {/* Top announcement bar */}
      <div className="w-full bg-green-700  text-[13px] text-center py-3 font-[var(--font-inter)] font-semibold">
        Meet Sonic-3: the best text-to-speech for voice agents{""}
        <span className="ml-1 text-gray-400" >|</span>
        <span className=" cursor-pointer ml-1 text-gray-400 hover:text-white">Learn more </span>
      </div>

      {/* Main navbar */}
      <nav className="sticky top-0 z-50  backdrop-blur  border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-10">

          <div className="flex items-center gap-1 text-lg font-semibold">
            <img src={logo} alt="Cartesia Logo" className="h-10 w-10 rounded-full"/>
            <span className="text-white hover:text-gray-500">Cartesia</span>
          </div>

          {/* Desktop links */}
          <div className="hidden md:flex font-[15px]  gap-8 text-l text-[#AEAEAE] pl-[-500px] ">
            <a className="hover:text-white transition" href="#">Models</a>
            <a className="hover:text-white transition" href="#">Agents</a>
            <a className="hover:text-white transition" href="#">Solutions</a>
            <a className="hover:text-white transition" href="#">Resources</a>
            <a className="hover:text-white transition" href="#">Pricing</a>
          </div>
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-4 font-[15px] ">
            <a href="#" className=" text-[#AEAEAE] hover:text-white transition">
              Contact sales
            </a>
            <button className="px-4 py-2 rounded-full border border-white/20  hover:bg-white/10 transition">
              Sign in
            </button>
            <button className="px-4 py-2 rounded-full bg-white text-black  hover:bg-gray-200 transition">
              Start for free
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white text-2xl"
          >
            ☰
          </button>

        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden bg-black border-t border-white/10 px-6 py-6 space-y-4 text-sm">
            <a className="block text-gray-300 hover:text-white" href="#">Models</a>
            <a className="block text-gray-300 hover:text-white" href="#">Agents</a>
            <a className="block text-gray-300 hover:text-white" href="#">Solutions</a>
            <a className="block text-gray-300 hover:text-white" href="#">Resources</a>
            <a className="block text-gray-300 hover:text-white" href="#">Pricing</a>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <button className="w-full py-2 border border-white/20 rounded-full">
                Sign in
              </button>
              <button className="w-full py-2 bg-white text-black rounded-full">
                Start for free
              </button>
            </div>
          </div>
        )}

      </nav>
    </header>
  );
};

export default Navbar;
