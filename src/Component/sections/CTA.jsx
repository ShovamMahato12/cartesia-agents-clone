import React from "react";
import Blue from "../../assets/Blue.webp";
import Pink from "../../assets/Pink.webp";
import Purple from "../../assets/Purple.webp";

export default function Industries() {
  return (
    <section className="relative text-white overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 py-18">

        {/* Label */}
        <p className="text-sm tracking-widest uppercase text-cyan-400 mb-6">
          For every industry
        </p>

        {/* Heading */}
        <h3 className="text-[48px] text-[#F5F3EF] md:text-5xl lg:text-5xl font-medium leading-tight max-w-4xl mb-10">
          Build the most intelligent voice agents, custom-fit to your industry
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-3 relative">

          <div className="relative lg:pr-12 lg:border-r lg:border-white/10 px-10">

            {/* Glow */}
            <div className="absolute top-24 left-1/2 -translate-x-1/2
              w-[420px] h-[420px]  rounded-full" />

            {/* Orb (masked black bg) */}
            <div className="h-[320px] flex items-center justify-center mb-12 relative z-10">
              <img
                src={Pink}
                alt="Healthcare"
                className="
                  w-[360px] h-[360px]
                  rounded-full
                  
                "
              />
            </div>

            <h3 className="text-[20px] text-[#F5F3F0] mb-3 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-pink-400" />
              Healthcare
            </h3>

            <p className="text-[#F5F3EFBF] text-[15px] mb-8 leading-relaxed">
              Improve patient management, provide faster answers on benefits
              eligibility, and maintain HIPAA compliance.
            </p>

            <p className="text-[13px]  text-[#F5F3EF66] mb-4">
              Build Line voice agents to
            </p>

            <ul className="space-y-3 text-[15px] text-[#F5F3EF] mb-4">
              <li>✓ Simplify patient requests</li>
              <li>✓ Streamline intake</li>
              <li>
                ✓ Answer questions 24/7 on billing, claims, and benefits eligibility
              </li>
            </ul>

            <button className="text-sm text-gray-400 hover:text-white transition">
              + Learn more →
            </button>
          </div>

          <div className="relative lg:px-12 lg:border-r lg:border-white/10 mt-20 lg:mt-0">

            <div className="absolute top-24 left-1/2 -translate-x-1/2
              w-[420px] h-[420px] blur-[140px] rounded-full" />

            <div className="h-[320px] flex items-center justify-center mb-12 relative z-10">
              <img
                src={Blue}
                alt="Finance"
                className="
                  w-[360px] h-[360px]
                  object-contain
                  mix-blend-lighten
                  rounded-full
                "
              />
            </div>

            <h3 className="text-[20px] text-[#F5F3F0] mb-3 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              Finance
            </h3>

            <p className="text-[#F5F3EFBF] text-[15px] mb-8 leading-relaxed">
              Reduce call center costs, modernize IVR systems, and maintain PCI
              compliance.
            </p>

            <p className="text-[13px]  text-[#F5F3EF66] mb-4">
              Build Line voice agents to
            </p>

            <ul className="space-y-3 text-[15px] text-[#F5F3EF] mb-4">
              <li>✓ Help with wealth management</li>
              <li>✓ Automate FNOL and reduce paperwork</li>
              <li>
                ✓ Handle inquiries 24/7 for banking, credit card, and loan accounts
              </li>
            </ul>

            <button className="text-sm text-gray-400 hover:text-white transition">
              + Learn more →
            </button>
          </div>

          <div className="relative lg:pl-12 mt-20 lg:mt-0">

            <div className="absolute top-24 left-1/2 -translate-x-1/2
              w-[420px] h-[420px] blur-[140px] rounded-full" />

            <div className="h-[320px] flex items-center justify-center mb-12 relative z-0">
              <img
                src={Purple}
                alt="Hospitality"
                className="
                  w-[360px] h-[360px]
                  object-contain
                  mix-blend-lighten
                  rounded-full
                "
              />
            </div>

            <h3 className="text-[20px] text-[#F5F3F0] mb-3 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-purple-400" />
              Hospitality
            </h3>

            <p className="text-[#F5F3EFBF] text-[15px] mb-8 leading-relaxed">
              Generate more revenue, simplify operations, and improve guest
              satisfaction.
            </p>

            <p className="text-[13px]  text-[#F5F3EF66] mb-4">
              Build Line voice agents to
            </p>

            <ul className="space-y-3 text-[15px] text-[#F5F3EF] mb-4">
              <li>✓ Automate booking</li>
              <li>✓ Streamline check-in</li>
              <li>
                ✓ Improve customer service with AI-powered turndown service and wakeup calls
              </li>
            </ul>

            <button className="text-sm text-gray-400 hover:text-white transition">
              + Learn more →
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
