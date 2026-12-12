"use client"

import { motion, useReducedMotion } from "framer-motion"
import { staggerContainer, revealVariants } from "@/lib/motion"

interface StaggerGroupProps {
  children: React.ReactNode
  className?: string
}

export function StaggerGroup({ children, className }: StaggerGroupProps) {
  const shouldReduce = useReducedMotion()

  if (shouldReduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className }: StaggerGroupProps) {
  const shouldReduce = useReducedMotion()

  if (shouldReduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div className={className} variants={revealVariants}>
      {children}
    </motion.div>
  )
}
