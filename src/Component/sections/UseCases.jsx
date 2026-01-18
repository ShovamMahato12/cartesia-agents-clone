import React from "react";
import usecases1 from "../../assets/usecases1.png";
import usecases2 from "../../assets/usecases2.png";
import usecases3 from "../../assets/usecases3.png";
import usecases4 from "../../assets/usecases4.png";

import BlueArcOrb from "../ui/BlueArcOrb";

const cards = [
  {
    label: "BUILD",
    title: "Robust SDK",
    desc:
      "Our SDK is everything you need to build the most powerful, intelligent agents with taste. Get advanced reasoning, parallel background tasks, and real-time system actions—all with ultra-low latency.",
    image: usecases1,
  },
  {
    label: "MODELS",
    title: "Top notch in-house models",
    desc:
      "Our fully-owned voice stack is underpinned by our leading Ink STT and Sonic TTS models plus deployment so you can fine-tune, co-locate, and optimize for max performance.",
    image: usecases2,
  },
  {
    label: "DEPLOY",
    title: "Fast deployment",
    desc:
      "The best agents are built via rapid, iterative development. Code → Deploy → Test. Repeat. Line is designed for rapid development loops.",
    image: usecases3,
  },
  {
    label: "TEST",
    title: "Built-in evaluations",
    desc:
      "How do you know your voice agent is any good? We added a framework for live testing, system metrics, and custom call analytics.",
    image: usecases4,
  },
];

const UseCases = () => {
  return (
    <section className="relative max-w-7xl mx-auto text-white overflow-hidden py-32">

      

      <div className="absolute inset-0 flex justify-center z-0 pointer-events-none">
        <div className="mt-[-100px] scale-[1]">
          <BlueArcOrb />
        </div>
      </div>

      <div className="relative z-10">

        <div className="text-center mb-30 px-6 ">
          <span className="text-m text-cyan-300 tracking-widest uppercase">
            LINE OVERVIEW
          </span>

          <h1 className="text-[48px] md:text-6xl text-[#F5F3EF] font-medium mt-4 mb-6 bg-[#181818] ">
            End-to-end—it's one continuous <br />
            Line of voice innovation
          </h1>

          <p className="text-[#F5F3EfB3] text-[17px] max-w-2xl mx-auto">
            Line lets you build, deploy, and test enterprise-grade voice agents on a
            consolidated stack that's fully owned, fully optimized.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-white/10 mt-[-80px] mb-[-127px]">
          {cards.map((card, index) => (
            <div
              key={index}
              className={`relative p-8 backdrop-blur-md border-white/10
                ${index < 3 ? "lg:border-r" : ""}
                border-b lg:border-b-0`}
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-[12px] tracking-widest text-[#F5F3EF]">
                  {card.label}
                </span>

                <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:bg-white/20 transition">
                  +
                </div>
              </div>

              <div className="mb-8 flex justify-center">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full max-w-[180px] opacity-80"
                />
              </div>

              <h3 className="text-[20px] text-[#F5F3EF] mb-3">
                {card.title}
              </h3>

              <p className="text-[15pz] text-white/60 leading-relaxed mb-16">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default UseCases;
