import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import useTheme from '../hooks/useTheme'

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'Labs', href: '#labs' },
  { label: 'Case Studies', href: '#cases' },
  { label: 'How it works', href: '#process' },
  { label: 'FAQ', href: '#faq' },
]

const MotionNav = motion.nav
const MotionA = motion.a
const MotionDiv = motion.div

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <MotionNav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-5 px-6"
    >
      <div
        className={`flex items-center justify-between w-full max-w-5xl px-5 py-3 rounded-2xl transition-all duration-500 ${scrolled
          ? 'bg-white/5 backdrop-blur-xl border border-white/10'
          : 'bg-white/[0.04] backdrop-blur-md border border-white/10'
          }`}
        style={{
          boxShadow: '0 4px 30px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
        }}
      >
        <MotionA
          href="#"
          className="text-white font-black text-lg tracking-tight flex items-center gap-2"
          whileHover={{ scale: 1.03 }}
        >
          LOGO
        </MotionA>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white/60 hover:text-white text-sm font-medium transition-colors duration-200 relative group"
            >
              {link.label}
              <span className={`absolute -bottom-0.5 left-0 w-0 h-px ${theme === 'dark' ? 'bg-white' : 'bg-neon-blue'} group-hover:w-full transition-all duration-300`} />
            </a>
          ))}
        </div>

        <MotionA
          href="#contact"
          className={`hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold uppercase tracking-widest transition-all duration-300 ${theme === 'dark'
            ? 'border-white/60 text-white hover:bg-white/10'
            : 'border-neon-blue/60 text-neon-blue hover:bg-neon-blue/10'
            }`}
          style={{
            boxShadow: theme === 'dark' ? '0 0 15px rgba(255,255,255,0.1)' : '0 0 15px rgba(79,156,249,0.2)',
          }}
          whileHover={{ scale: 1.05, boxShadow: theme === 'dark' ? '0 0 25px rgba(255,255,255,0.3)' : '0 0 25px rgba(79,156,249,0.4)' }}
          whileTap={{ scale: 0.97 }}
        >
          Get in Touch
        </MotionA>

        <button
          onClick={toggleTheme}
          className="ml-auto md:ml-4 p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <button
          className="md:hidden ml-2 text-white/70 hover:text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            {mobileOpen ? (
              <path d="M5 5L17 17M17 5L5 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            ) : (
              <path d="M3 7h16M3 12h16M3 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <MotionDiv
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 left-6 right-6 glass rounded-2xl border border-white/10 p-4 flex flex-col gap-3"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-white/70 hover:text-white text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" className={`${theme === 'dark' ? 'text-white' : 'text-neon-blue'} text-sm font-bold border-t border-white/10 pt-3`}>
              Get in Touch →
            </a>
          </MotionDiv>
        )}
      </AnimatePresence>
    </MotionNav>
  )
}
