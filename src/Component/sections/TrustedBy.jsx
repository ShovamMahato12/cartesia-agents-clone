import React from "react";
import globe from "../../assets/globe.avif";


export default function TrustedBy() {
  return (
    <section className="relative text-white overflow-hidden">
      <div className="max-w-7xl mx-auto  grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* LEFT – GLOBE */}
        <div className="relative flex justify-center lg:justify-start min-h-full ">
          <img
            src={globe}
            alt="Globe"
            className="w-[1200px]  opacity-100 "
          />

          {/* Blue curve glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-1/2 top-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/30 blur-3xl" />
          </div>
        </div>

        {/* RIGHT – CONTENT */}
        <div className="px-3 py-10">
          <p className="text-sm tracking-widest text-cyan-400 uppercase mb-4">
            Trust and Security
          </p>

          <h2 className="text-[48px] text-[#F5F3EF] md:text-5xl font-semibold leading-tight mb-6">
            Enterprise-ready with
            <br />
            production-grade agents
            <br />
            at scale
          </h2>

          <button className="inline-flex items-center px-6 py-3 rounded-full text-[15px] bg-[#F5F3EF] text-[#181818] font-medium hover:bg-gray-200 transition mb-10">
            Deploy with trust
          </button>

          <div className="space-y-8">

            {/* Item 1 */}
            <div>
              <div className="flex items-start gap-3">
                <span className="text-cyan-400">✓</span>
                <div>
                  <h4 className="font-semibold text-[#F5F3F0] mb-1">
                    Reliable and always on
                  </h4>
                  <p className="text-gray-400 text-[15px]">
                    Get dependable uptime and priority support with custom SLAs.
                  </p>
                </div>
              </div>
            </div>

            {/* Item 2 */}
            <div>
              <div className="flex items-start gap-3">
                <span className="text-cyan-400">✓</span>
                <div>
                  <h4 className="font-semibold mb-1 text-[#F5F3F0]">
                    Compliant and secure
                  </h4>
                  <p className="text-gray-400 text-sm mb-3 text-[15px]">
                    SOC-2 Type 2, HIPAA, PCI Level 1 compliant, with support for SSO.
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-1 rounded-full border border-white/20 text-sm text-[#F5F3F0B3]">
                      SOC 2 Type II
                    </span>
                    <span className="px-4 py-1 rounded-full border border-white/20 text-sm text-[#F5F3F0B3]">
                      HIPAA
                    </span>
                    <span className="px-4 py-1 rounded-full border border-white/20 text-sm text-[#F5F3F0B3]">
                      PCI Level 1
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Item 3 */}
            <div>
              <div className="flex items-start gap-3">
                <span className="text-cyan-400">✓</span>
                <div>
                  <h4 className="font-semibold mb-1 text-[#F5F3F0]">
                    Flexible and private
                  </h4>
                  <p className="text-gray-400 text-[15px] mb-3">
                    Deploy flexibly to meet compliance, residency, and security needs.
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-1 rounded-full border border-white/20 text-sm text-[#F5F3F0B3]">
                      Secure API
                    </span>
                    <span className="px-4 py-1 rounded-full border border-white/20 text-sm text-[#F5F3F0B3]">
                      Managed in-VPC (on-prem)
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
