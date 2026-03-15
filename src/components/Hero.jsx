import { useRef, useMemo } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import useTheme from '../hooks/useTheme'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

const MotionDiv = motion.div
const MotionH1 = motion.h1
const MotionP = motion.p
const MotionA = motion.a

function CubeVisual() {
  const { theme } = useTheme()

  return (
    <div className="relative flex items-center justify-center w-56 h-56 mx-auto mt-10">
      <MotionDiv
        animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 rounded-full"
        style={{
          background: theme === 'dark' ? 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(79,156,249,0.3) 0%, transparent 70%)',
        }}
      />
      <MotionDiv
        animate={{ scale: [1, 1.12, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        className="absolute w-32 h-32 rounded-full"
        style={{
          background: theme === 'dark' ? 'radial-gradient(circle, rgba(255,255,255,0.5) 0%, transparent 65%)' : 'radial-gradient(circle, rgba(79,156,249,0.5) 0%, transparent 65%)',
        }}
      />

      <MotionDiv
        animate={{ y: [-4, 4, -4], rotateZ: [0, 1, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 w-24 h-24 rounded-2xl flex items-center justify-center"
        style={{
          background: theme === 'dark' ? 'linear-gradient(145deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.05) 50%, rgba(0,0,0,0.8) 100%)' : 'linear-gradient(145deg, rgba(79,156,249,0.35) 0%, rgba(0,191,255,0.15) 50%, rgba(15,30,60,0.6) 100%)',
          backdropFilter: 'blur(20px)',
          border: theme === 'dark' ? '1px solid rgba(255,255,255,0.5)' : '1px solid rgba(79,156,249,0.5)',
          boxShadow: theme === 'dark'
            ? '0 0 40px rgba(255,255,255,0.6), 0 0 80px rgba(255,255,255,0.3), inset 0 1px 0 rgba(255,255,255,0.5)'
            : '0 0 40px rgba(79,156,249,0.6), 0 0 80px rgba(79,156,249,0.3), inset 0 1px 0 rgba(255,255,255,0.3)',
        }}
      >
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <path
            d="M20 5L35 13V27L20 35L5 27V13L20 5Z"
            fill="rgba(255,255,255,0.9)"
            stroke={theme === 'dark' ? "rgba(255,255,255,1)" : "rgba(79,156,249,0.8)"}
            strokeWidth="1"
          />
          <path
            d="M20 5V20M20 20L35 13M20 20L5 13"
            stroke={theme === 'dark' ? "rgba(255,255,255,0.8)" : "rgba(79,156,249,0.6)"}
            strokeWidth="1"
            strokeDasharray="2 2"
          />
        </svg>
      </MotionDiv>

      <MotionDiv
        animate={{ y: [-3, 3, -3], x: [1, -1, 1] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute bottom-2 right-6 w-20 h-20"
        style={{ filter: theme === 'dark' ? 'drop-shadow(0 0 12px rgba(255,255,255,0.5))' : 'drop-shadow(0 0 12px rgba(79,156,249,0.4))' }}
      >
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M30 70 C28 65 26 58 26 50 L26 38 C26 35 28 33 31 33 C34 33 36 35 36 38 L36 30 C36 27 38 25 41 25 C44 25 46 27 46 30 L46 32 C46 29 48 27 51 27 C54 27 56 29 56 32 L56 35 C57 32 59 31 61 32 C63 33 64 35 64 38 L64 52 C64 60 60 67 54 71 Z"
            fill={theme === 'dark' ? "rgba(255,255,255,0.15)" : "rgba(180,200,230,0.25)"}
            stroke={theme === 'dark' ? "rgba(255,255,255,0.3)" : "rgba(150,180,220,0.4)"}
            strokeWidth="1.5"
          />
          <path
            d="M31 38 L31 22 C31 19 33 17 36 17 C39 17 41 19 41 22 L41 33"
            fill={theme === 'dark' ? "rgba(255,255,255,0.15)" : "rgba(180,200,230,0.25)"}
            stroke={theme === 'dark' ? "rgba(255,255,255,0.3)" : "rgba(150,180,220,0.4)"}
            strokeWidth="1.5"
          />
          <circle cx="36" cy="17" r="4" fill={theme === 'dark' ? "rgba(255,255,255,0.4)" : "rgba(79,156,249,0.3)"} />
        </svg>
      </MotionDiv>
    </div>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const { theme } = useTheme()

  const y = useTransform(scrollYProgress, [0, 1], [0, -60])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const stars = useMemo(() => {
    return Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      size: (i * 7) % 3 === 0 ? 2 : 1,
      top: `${(i * 13) % 100}%`,
      left: `${(i * 17) % 100}%`,
      opacity: ((i * 3) % 5 + 1) / 10,
      duration: ((i * 2) % 3) + 2,
      delay: (i % 5) * 0.5,
      opacityRange: [0.2, 0.5, 0.2]
    }));
  }, []);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-start pt-20 md:pt-32 overflow-hidden bg-black"
    >
      <div
        className="absolute inset-0"
        style={{
          background: theme === 'dark' ? 'radial-gradient(ellipse 120% 80% at 50% 0%, #0a0a0a 0%, #000000 60%)' : 'radial-gradient(ellipse 120% 80% at 50% 0%, #050d1a 0%, #000000 60%)',
        }}
      />

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {stars.map((star) => (
          <MotionDiv
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              width: star.size,
              height: star.size,
              top: star.top,
              left: star.left,
              opacity: star.opacity,
            }}
            animate={{ opacity: star.opacityRange }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              delay: star.delay,
            }}
          />
        ))}
      </div>

      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] pointer-events-none"
        style={{
          background: theme === 'dark'
            ? 'radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.2) 0%, transparent 65%)'
            : 'radial-gradient(ellipse at 50% 0%, rgba(79,156,249,0.18) 0%, transparent 65%)',
        }}
      />

      <MotionDiv
        style={{ y, opacity }}
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto w-full"
      >
        <MotionDiv
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-4 md:gap-5"
        >
          <MotionDiv
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium text-white/80"
            style={{
              background: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(79,156,249,0.08)',
              border: theme === 'dark' ? '1px solid rgba(255,255,255,0.5)' : '1px solid rgba(79,156,249,0.3)',
              backdropFilter: 'blur(10px)',
              boxShadow: theme === 'dark' ? '0 0 20px rgba(255,255,255,0.2)' : '0 0 20px rgba(79,156,249,0.1)',
            }}
          >
            AI Dev Lab
          </MotionDiv>

          <MotionH1
            variants={itemVariants}
            className="text-[2.2rem] sm:text-4xl md:text-7xl font-black tracking-tight leading-[1.1] text-white"
          >
            {theme === 'dark' ? 'Every idea starts in the shadows' : 'Every idea starts in the light'}
          </MotionH1>

          <MotionP
            variants={itemVariants}
            className="text-[1.8rem] sm:text-3xl md:text-6xl font-black tracking-tight bg-clip-text text-transparent"
            style={{
              backgroundImage: theme === 'dark' ? 'none' : 'linear-gradient(135deg, #6ab4ff 0%, #4F9CF9 40%, #00BFFF 100%)',
              color: theme === 'dark' ? '#ffffff' : 'transparent',
              WebkitBackgroundClip: theme === 'dark' ? 'none' : 'text',
              WebkitTextFillColor: theme === 'dark' ? '#ffffff' : 'transparent',
              textShadow: 'none',
              filter: theme === 'dark' ? 'drop-shadow(0 0 30px rgba(255,255,255,0.5))' : 'drop-shadow(0 0 30px rgba(79,156,249,0.6))',
            }}
          >
            {theme === 'dark' ? 'We bring it to light.' : 'We build it right.'}
          </MotionP>

          <MotionP
            variants={itemVariants}
            className="max-w-xl text-sm md:text-base text-white/45 leading-relaxed"
          >
            XYZ is an AI Dev Lab helping founders turn ideas into real, scalable products, with
            clarity, not chaos. Build. Fix. Scale. Gain traction, guided by systems, AI, and elite
            operators.
          </MotionP>

          <MotionDiv
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 mt-1"
          >
            <MotionA
              href="#contact"
              className="px-7 py-3 rounded-lg font-semibold text-sm text-black"
              style={{ background: theme === 'dark' ? '#ffffff' : 'linear-gradient(135deg, #c8e0ff 0%, #ffffff 100%)' }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Get In Touch
            </MotionA>
            <MotionA
              href="#process"
              className="px-7 py-3 rounded-lg font-semibold text-sm text-white/80 border"
              style={{
                background: theme === 'dark' ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(8px)',
                borderColor: theme === 'dark' ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.2)'
              }}
              whileHover={{ scale: 1.05, y: -2, borderColor: theme === 'dark' ? '#ffffff' : 'rgba(255,255,255,0.4)', background: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)' }}
              whileTap={{ scale: 0.97 }}
            >
              Learn More
            </MotionA>
          </MotionDiv>
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <CubeVisual />
        </MotionDiv>
      </MotionDiv>

      <div
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #000000)' }}
      />
    </section>
  )
}
