"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp } from "@/lib/utils";
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return <motion.div className={className} variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] } } }} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}>{children}</motion.div>;
}
