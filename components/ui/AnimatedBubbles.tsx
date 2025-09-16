import React from 'react'
import { motion } from 'framer-motion'

interface BubbleProps {
  size: number
  delay: number
  duration: number
  x: number
  y: number
}

const Bubble: React.FC<BubbleProps> = ({ size, delay, duration, x, y }) => {
  return (
    <motion.div
      className="absolute rounded-full opacity-20"
      style={{
        width: size,
        height: size,
        left: `${x}%`,
        top: `${y}%`,
        background: 'linear-gradient(135deg, var(--primary) 0%, var(--muted) 100%)',
      }}
      animate={{
        y: [0, -100, 0],
        x: [0, 20, 0],
        scale: [1, 1.1, 1],
        opacity: [0.2, 0.4, 0.2],
      }}
      transition={{
        duration: duration,
        delay: delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  )
}

const AnimatedBubbles: React.FC = () => {
  const bubbles = [
    { size: 60, delay: 0, duration: 8, x: 10, y: 20 },
    { size: 40, delay: 2, duration: 10, x: 80, y: 10 },
    { size: 80, delay: 1, duration: 12, x: 20, y: 80 },
    { size: 50, delay: 3, duration: 9, x: 70, y: 70 },
    { size: 70, delay: 0.5, duration: 11, x: 90, y: 40 },
    { size: 30, delay: 2.5, duration: 7, x: 5, y: 60 },
    { size: 45, delay: 1.5, duration: 13, x: 85, y: 85 },
    { size: 55, delay: 0.8, duration: 10.5, x: 15, y: 30 },
    { size: 35, delay: 3.2, duration: 8.5, x: 75, y: 15 },
    { size: 65, delay: 1.8, duration: 11.5, x: 95, y: 75 },
  ]

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {bubbles.map((bubble, index) => (
        <Bubble key={index} {...bubble} />
      ))}
    </div>
  )
}

export default AnimatedBubbles 