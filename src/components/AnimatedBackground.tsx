"use client"

import { motion } from "framer-motion"
import { useEffect } from "react"

const codeParticles = [
  { label: "API", x: "9%", y: "18%", delay: 0 },
  { label: "UX", x: "78%", y: "14%", delay: 0.4 },
  { label: "DB", x: "16%", y: "72%", delay: 0.8 },
  { label: "TS", x: "86%", y: "62%", delay: 1.2 },
  { label: "CI", x: "58%", y: "82%", delay: 1.6 },
  { label: "UI", x: "42%", y: "11%", delay: 2 },
]

export function AnimatedBackground() {
  useEffect(() => {
    const updateCursor = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`)
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`)
    }

    window.addEventListener("pointermove", updateCursor, { passive: true })
    return () => window.removeEventListener("pointermove", updateCursor)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--cursor-x)_var(--cursor-y),oklch(0.78_0.19_151_/_0.16),transparent_23rem)]" />
      <div className="absolute inset-0 kinetic-grid opacity-70 [mask-image:radial-gradient(circle_at_center,black,transparent_78%)]" />

      <motion.div
        className="absolute -left-24 top-24 h-64 w-[145%] rotate-[-8deg] bg-linear-to-r from-transparent via-primary/20 to-transparent blur-2xl"
        animate={{ x: ["-12%", "8%", "-12%"], opacity: [0.25, 0.72, 0.25] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-32 bottom-28 h-52 w-[115%] rotate-[12deg] bg-linear-to-r from-transparent via-accent/18 to-transparent blur-2xl"
        animate={{ x: ["9%", "-10%", "9%"], opacity: [0.18, 0.58, 0.18] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
      />

      <div className="absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10 opacity-70 [animation:pulse-ring_5.5s_ease-in-out_infinite]" />
      <div className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/10 opacity-60 [animation:pulse-ring_4.5s_ease-in-out_infinite_reverse]" />

      {codeParticles.map((item) => (
        <motion.div
          key={item.label}
          className="absolute rounded-sm border border-primary/20 bg-background/35 px-2 py-1 font-mono text-[10px] tracking-[0.35em] text-primary/70 backdrop-blur-sm"
          style={{ left: item.x, top: item.y }}
          animate={{ y: [0, -18, 0], opacity: [0.28, 0.86, 0.28] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: item.delay }}
        >
          {item.label}
        </motion.div>
      ))}

      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,oklch(0.045_0.018_245_/_0.92)_88%)]" />
      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(transparent_95%,oklch(1_0_0_/_0.8)_96%)] [background-size:100%_6px]" />
    </div>
  )
}
