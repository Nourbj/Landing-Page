import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import useTheme from '../hooks/useTheme'

const lines = [
  { text: 'We understand your pain..', isSmall: true },
  { text: 'Ideas often collapse', suffix: ' between vision and execution.', highlight: true },
  { text: 'Fast MVPs break. SaaS bends under growth.' },
  { text: 'Too many tools. AI stacked on fragile systems.' },
  { text: 'Reality doesn\'t care how fast you built. It only rewards' },
  { text: 'what\'s built to last.' },
]

const MotionDiv = motion.div
const MotionP = motion.p

function AnimatedLine({ text, highlight, isSmall, suffix, index, totalLines, scrollYProgress }) {
  const { theme } = useTheme()
  const start = index / (totalLines + 1)
  const end = (index + 1.5) / (totalLines + 1)
  const rawBlur = useTransform(scrollYProgress, [start, end], [10, 0])
  const opacity = useTransform(scrollYProgress, [start, end], [0.08, 1])
  const x = useTransform(scrollYProgress, [start, end], [-10, 0])

  const color = useTransform(
    scrollYProgress,
    [start, (start + end) / 2, end],
    [
      isSmall ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.05)',
      isSmall ? 'rgba(255,255,255,0.9)' : highlight ? (theme === 'dark' ? '#ffffff' : 'rgba(79,156,249,1)') : 'rgba(255,255,255,0.3)',
      isSmall ? 'rgba(255,255,255,0.8)' : highlight ? (theme === 'dark' ? '#dddddd' : 'rgba(79,156,249,0.9)') : 'rgba(255,255,255,0.2)',
    ]
  )

  const blurFilter = useTransform(rawBlur, (v) => `blur(${v}px)`)
  const textShadow = useTransform(scrollYProgress, [start, end], [
    '0 0 0px transparent',
    highlight || isSmall
      ? (theme === 'dark' ? '0 0 20px rgba(255,255,255,0.6), 0 0 40px rgba(255,255,255,0.2)' : '0 0 20px rgba(79,156,249,0.6), 0 0 40px rgba(79,156,249,0.2)')
      : '0 0 0px transparent',
  ])

  return (
    <MotionDiv style={{ opacity, x, filter: blurFilter }} className="relative z-10">
      <MotionP
        style={{ color, textShadow }}
        className={`inline-block ${isSmall
          ? 'text-lg md:text-xl font-medium text-white tracking-wide mb-2'
          : highlight
            ? 'text-3xl md:text-5xl lg:text-5xl font-semibold tracking-tight leading-snug'
            : 'text-2xl md:text-4xl lg:text-4xl font-medium tracking-tight text-white/30 leading-snug'
          }`}
      >
        {text}
        {suffix && (
          <span className="text-white/30 font-medium">
            {suffix}
          </span>
        )}
      </MotionP>
    </MotionDiv>
  )
}

export default function WeUnderstandSection() {
  const { theme } = useTheme()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  return (
    <section
      id="understand"
      ref={ref}
      className="relative min-h-[200vh] flex flex-col justify-start bg-black py-32"
    >
      <div className="sticky top-20 z-20 px-4 md:px-16 lg:px-24 mb-0 pointer-events-none">
        <MotionDiv
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`inline-flex items-center gap-2 ${theme === 'dark' ? 'text-white/40' : 'text-neon-blue/60'} text-xs font-semibold tracking-widest uppercase mb-6`}
        >
        </MotionDiv>
      </div>

      <div className="sticky top-32 z-10 px-4 md:px-16 lg:px-24 py-12">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-1.5 z-10 relative px-4">
          {lines.map((line, i) => (
            <AnimatedLine
              key={i}
              text={line.text}
              isSmall={line.isSmall}
              highlight={line.highlight}
              suffix={line.suffix}
              index={i}
              totalLines={lines.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{
            background:
              theme === 'dark' ? 'radial-gradient(ellipse at center, rgba(255,255,255,0.05) 0%, transparent 65%)' : 'radial-gradient(ellipse at center, rgba(79,156,249,0.05) 0%, transparent 65%)',
          }}
        />
      </div>
    </section>
  )
}
