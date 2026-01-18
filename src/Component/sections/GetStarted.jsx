import React from "react";
import { Plus } from "lucide-react";

const CTAbar = () => {
  return (
    <div className="w-full flex justify-center ">
      <div
        className="
          w-full max-w-7xl
          flex items-center justify-between
          px-20 py-12
          border border-white/10 pl-20
        ">
      
        {/* Left content */}
        <div className="flex items-center gap-3 text-white">
          <span className="flex items-center justify-center rounded-full border border-white/40">
            <Plus size={27} />
          </span>
          <p className="  font-bold  text-[24px] ">
            Empower your business with voice AI
          </p>
          
        </div>

        {/* Right button */}
        <button
          className="
            px-5 py-2
            text-[24px] font-medium
            text-black
            bg-[#F5F3EF]
            rounded-full
            hover:bg-white/90
            transition
          "
        >
          Get started
        </button>
      </div>
    </div>
  );
};

export default CTAbar;
