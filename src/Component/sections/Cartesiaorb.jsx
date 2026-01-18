import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const rings = [
  { cx: 480, cy: 300, color: "#00c0fd" },
  { cx: 456.6, cy: 356.6, color: "#063af1" },
  { cx: 400, cy: 380, color: "#00c0fd" },
  { cx: 343.4, cy: 356.6, color: "#063af1" },
  { cx: 320, cy: 300, color: "#00c0fd" },
  { cx: 343.4, cy: 243.4, color: "#063af1" },
  { cx: 400, cy: 220, color: "#00c0fd" },
  { cx: 456.6, cy: 243.4, color: "#063af1" },
];

/* 🔵 Comet Arc */
const CometArc = ({ cx, cy, r, duration }) => (
  <g>
    {/* Tail */}
    <motion.circle
      cx={cx}
      cy={cy}
      r={r}
      fill="none"
      stroke="#7DD3FC"
      strokeWidth="1"
      strokeDasharray="200 700"
      opacity={0.3}
      animate={{ rotate: 360 }}
      transformOrigin={`${cx}px ${cy}px`}
      transition={{ duration, ease: "linear", repeat: Infinity }}
    />

    {/* Mid */}
    <motion.circle
      cx={cx}
      cy={cy}
      r={r}
      fill="none"
      stroke="#7DD3FC"
      strokeWidth="2"
      strokeDasharray="150 700"
      opacity={0.6}
      animate={{ rotate: 360 }}
      transformOrigin={`${cx}px ${cy}px`}
      transition={{ duration, ease: "linear", repeat: Infinity }}
    />

    {/* Head */}
    <motion.circle
      cx={cx}
      cy={cy}
      r={r}
      fill="none"
      stroke="#7DD3FC"
      strokeWidth="4"
      strokeDasharray="400 700"
      animate={{ rotate: 360 }}
      transformOrigin={`${cx}px ${cy}px`}
      transition={{ duration, ease: "linear", repeat: Infinity }}
    />
  </g>
);

const CartesiaOrb = () => {
  const [arcA, setArcA] = useState(0);
  const [arcB, setArcB] = useState(4); 
  

  useEffect(() => {
    const id = setInterval(() => {
      setArcA((prev) => (prev + 1) % rings.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setArcB((prev) => (prev + 1) % rings.length);
    }, 10000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (arcA === arcB) {
      setArcB((arcB + 1) % rings.length);
    }
  }, [arcA, arcB]);

  return (
    <motion.div
      className="relative w-[460px] h-[460px] mx-auto"
      animate={{ scale: [1, 1.5, 1] }}
      transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
    >
      <svg viewBox="0 0 800 600" className="w-full h-full overflow-hidden">
        <defs>
  <mask id="orbMask">
    <rect width="100%" height="100%" fill="black" />
    <circle cx="400" cy="300" r="200" fill="white" />
  </mask>

  {/* 🔥 BLUE GLOW */}
  <radialGradient id="orbGlowGradient">
    <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.8" />
    <stop offset="40%" stopColor="#2563EB" stopOpacity="0.55" />
    <stop offset="70%" stopColor="#1E40AF" stopOpacity="0.25" />
    <stop offset="100%" stopColor="#000000" stopOpacity="0" />
  </radialGradient>
</defs>

{/* 🔥 GLOW CIRCLE */}
<motion.circle
  cx="400"
  cy="300"
  r="320"
  fill="url(#orbGlowGradient)"
  animate={{
    scale: [1.15, 1.15, 1.15],
    opacity: [0.5, 0.85, 0.5],
  }}
  transition={{
    duration: 5,
    ease: "easeInOut",
    repeat: Infinity,
  }}
/>

        {/* Orb body */}
        <g mask="url(#orbMask)">
          {rings.map((ring, i) => (
            <motion.circle
              key={i}
              cx={ring.cx}
              cy={ring.cy}
              r="120"
              fill={ring.color}
              opacity="0.55"
              animate={{
                x: [0, 5, -5, 0],
                y: [0, -5, 5, 0],
              }}
              transition={{
                duration: 6 + i * 0.6,
                ease: "easeInOut",
                repeat: Infinity,
              }}
            />
          ))}
        </g>

        {/* 🔵 Arc A (4s jump) */}
        <CometArc
          cx={rings[arcA].cx}
          cy={rings[arcA].cy}
          r={120}
          duration={4.5}
        />

        {/* 🔵 Arc B (6s jump) */}
        <CometArc
          cx={rings[arcB].cx}
          cy={rings[arcB].cy}
          r={120}
          duration={4.5}
        />
      </svg>
    </motion.div>
  );
};

export default CartesiaOrb;
