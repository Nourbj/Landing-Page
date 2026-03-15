import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import useTheme from '../hooks/useTheme'

const MotionDiv = motion.div

export default function CTASection() {
  const { theme } = useTheme()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.4], [0, 1])
  const y = useTransform(scrollYProgress, [0, 0.4], [60, 0])

  return (
    <section
      id="contact"
      ref={ref}
      className="relative bg-black py-32 px-6 overflow-hidden"
    >
      <MotionDiv
        style={{ opacity: opacity, y: useTransform(scrollYProgress, [0, 0.4], [-60, 0]) }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-[300px]"
      >
        <div
          className="w-full h-full"
          style={{
            background: theme === 'dark' ? 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0.9) 100%)' : 'linear-gradient(to bottom, transparent, rgba(79,156,249,0.8) 50%, rgba(255,255,255,0.9) 100%)',
            boxShadow: theme === 'dark' ? '0 0 20px rgba(255,255,255,0.4), 0 0 40px rgba(255,255,255,0.2)' : '0 0 20px rgba(79,156,249,0.8), 0 0 40px rgba(79,156,249,0.4)',
            borderRadius: '4px'
          }}
        />
      </MotionDiv>

      <MotionDiv
        style={{ opacity, y }}
        className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto gap-8 pt-32"
      >
        <MotionDiv
          className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-xl text-white font-bold text-base tracking-wide overflow-hidden cursor-default transition-all duration-300"
          style={{
            background: theme === 'dark' ? 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.3) 100%)' : 'linear-gradient(135deg, rgba(79,156,249,0.5) 0%, rgba(0,191,255,0.8) 100%)',
            backdropFilter: 'blur(10px)',
            boxShadow: theme === 'dark' ? '0 0 40px rgba(255,255,255,0.4), inset 0 0 10px rgba(255,255,255,0.4)' : '0 0 40px rgba(79,156,249,0.8), inset 0 0 10px rgba(255,255,255,0.4)',
            border: '1px solid rgba(255,255,255,0.2)'
          }}
          whileHover={{
            scale: 1.05,
            boxShadow: theme === 'dark' ? '0 0 60px rgba(255,255,255,0.6), inset 0 0 15px rgba(255,255,255,0.5)' : '0 0 60px rgba(79,156,249,1), inset 0 0 15px rgba(255,255,255,0.5)',
          }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-white/60 blur-[2px] rounded-full" />

          Get in Touch
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="group-hover:translate-x-1 transition-transform duration-200"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </MotionDiv>
      </MotionDiv>

      <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none rounded-full"
        style={{
          background: theme === 'dark' ? 'radial-gradient(ellipse at center, rgba(255,255,255,0.1) 0%, transparent 70%)' : 'radial-gradient(ellipse at center, rgba(79,156,249,0.15) 0%, rgba(0,191,255,0.05) 50%, transparent 70%)',
        }}
      />
    </section>
  )
}
