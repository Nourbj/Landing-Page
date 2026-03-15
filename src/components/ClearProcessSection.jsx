import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import useTheme from '../hooks/useTheme'

const steps = [
  {
    number: '01',
    title: 'Fit ',
    highlight: 'Check',
    description:
      'We review what exists and tell you the truth. If we\'re not a good fit, we\'ll tell you. We don\'t take unclear visions or empty projects.\nThis protects both sides.',
  },
  {
    number: '02',
    title: 'Choose ',
    highlight: 'Engagement',
    description:
      'If you know exactly what you want built, we define the scope, lock timeline and price, and deliver to a clear outcome — even if we underestimate. If you need ongoing execution, we assemble a fractional team that can build, fix, and scale without hiring, HR, or long-term commitments.',
  },
  {
    number: '03',
    title: 'Build with ',
    highlight: 'Visibility',
    description:
      'Work runs in a steady rhythm. Every week, you see what was done, what\'s next, and what\'s blocked. Bi-weekly calls keep progress aligned. You always know who\'s working, on what, and why — no black boxes, no blind trust.',
  },
  {
    number: '04',
    title: 'Guarantees & ',
    highlight: 'Accountability',
    description:
      'If we underestimate, we finish the work. If a team member isn\'t the right fit, we replace them. You own the code from day one, and you can exit anytime with everything in hand. Accountability isn\'t promised — it\'s built into the system.',
  },
  {
    number: '05',
    title: 'Scale or Exit ',
    highlight: 'Cleanly',
    description:
      'Continue, scale the team, or stop — no pressure, no dependency, no cleanup phase. If the foundations are solid, scaling becomes optional, not forced.',
  },
]

const MotionDiv = motion.div

function StepCard({ step, index, totalSteps, scrollYProgress }) {
  const { theme } = useTheme()
  const start = 0.05 + (index / totalSteps) * 0.75
  const end = start + 0.18

  const opacity = useTransform(scrollYProgress, [start - 0.05, start, end], [0, 1, 1])
  const x = useTransform(
    scrollYProgress,
    [start - 0.05, start],
    [index % 2 === 0 ? -40 : 40, 0]
  )

  return (
    <MotionDiv
      style={{ opacity, x }}
      className={`relative flex flex-col w-full max-w-sm ${index % 2 === 0 ? 'md:items-start md:text-left ml-4 md:ml-12' : 'md:items-end md:text-right mr-4 md:mr-12'
        }`}
    >
      <h3 className={`text-white text-3xl md:text-3xl lg:text-4xl font-light tracking-tight mb-3 flex items-baseline flex-wrap gap-x-2 w-full ${index % 2 === 0 ? 'justify-start' : 'md:justify-end justify-start'
        }`}>
        {step.number}. {step.title}
        <strong
          className="font-medium ml-[0.2em]"
          style={{
            background: theme === 'dark' ? 'none' : 'linear-gradient(135deg, #4F9CF9, #00BFFF)',
            WebkitBackgroundClip: theme === 'dark' ? 'none' : 'text',
            WebkitTextFillColor: theme === 'dark' ? '#ffffff' : 'transparent',
            backgroundClip: theme === 'dark' ? 'none' : 'text',
            color: theme === 'dark' ? '#ffffff' : 'transparent',
            textShadow: 'none',
          }}
        >
          {step.highlight}
        </strong>
      </h3>
      <p className="text-white/60 text-xs md:text-sm font-light leading-relaxed whitespace-pre-line">
        {step.description}
      </p>
    </MotionDiv>
  )
}

export default function ClearProcessSection() {
  const { theme } = useTheme()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const beamScaleY = useTransform(scrollYProgress, [0.05, 0.9], [0, 1])
  const smoothScale = useSpring(beamScaleY, { stiffness: 80, damping: 20 })

  return (
    <section
      id="process"
      ref={ref}
      className="relative bg-black py-32 px-6"
    >
      <div className="max-w-6xl mx-auto mb-32 relative z-10">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center gap-4"
        >
          <div className="inline-flex items-center px-4 py-1 rounded-full border border-white/20 text-white/60 text-xs font-semibold tracking-widest uppercase mb-2" style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', boxShadow: theme === 'dark' ? '0 0 10px rgba(255,255,255,0.2), inset 0 0 5px rgba(255,255,255,0.1)' : '0 0 10px rgba(79,156,249,0.2), inset 0 0 5px rgba(79,156,249,0.1)' }}>
            How it works
          </div>

          <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight flex items-center justify-center gap-2">
            A Clear <span style={{ color: theme === 'dark' ? '#ffffff' : '#4F9CF9' }}>Process</span>
          </h2>
          <p className="text-white/40 text-xs md:text-sm mt-1">
            This is exactly how working with XYZ works
          </p>
        </MotionDiv>
      </div>

      <div className="max-w-3xl mx-auto relative">
        <div className="absolute left-6 md:left-[calc(50%-1px)] top-0 bottom-0 w-px bg-white/5" />

        <MotionDiv
          style={{
            scaleY: smoothScale,
            transformOrigin: 'top center',
          }}
          className="absolute left-[calc(50%-2px)] top-0 bottom-0 w-1"
        >
          <div
            className="w-full h-full"
            style={{
              background: theme === 'dark' ? 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.7) 10%, rgba(255,255,255,0.9) 50%, rgba(255,255,255,0.7) 90%, transparent)' : 'linear-gradient(to bottom, transparent, rgba(79,156,249,0.8) 10%, rgba(255,255,255,0.9) 50%, rgba(79,156,249,0.8) 90%, transparent)',
              boxShadow: theme === 'dark' ? '0 0 20px rgba(255,255,255,0.6), 0 0 40px rgba(255,255,255,0.3)' : '0 0 20px rgba(79,156,249,0.8), 0 0 40px rgba(79,156,249,0.4)',
              borderRadius: '2px'
            }}
          />
        </MotionDiv>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-32 relative z-10 pt-20">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`flex w-full ${i % 2 === 0
                ? 'md:col-start-2 justify-start'
                : 'md:col-start-1 md:justify-end'
                }`}
            >
              <StepCard
                step={step}
                index={i}
                totalSteps={steps.length}
                scrollYProgress={scrollYProgress}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[1000px]"
          style={{
            background:
              theme === 'dark' ? 'radial-gradient(ellipse at center, rgba(255,255,255,0.05) 0%, transparent 70%)' : 'radial-gradient(ellipse at center, rgba(79,156,249,0.04) 0%, transparent 70%)',
          }}
        />
      </div>
    </section>
  )
}
