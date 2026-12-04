import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

const SPRING = { damping: 26, stiffness: 150, mass: 0.8 }

export default function CursorSpotlight() {
  const shouldReduceMotion = useReducedMotion()
  const [active, setActive] = useState(false)
  const activeRef = useRef(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const spotlightX = useSpring(mouseX, SPRING)
  const spotlightY = useSpring(mouseY, SPRING)

  useEffect(() => {
    if (shouldReduceMotion) {
      activeRef.current = false
      return
    }

    const hide = () => {
      if (!activeRef.current) return
      activeRef.current = false
      setActive(false)
    }

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') {
        hide()
        return
      }
      if (!activeRef.current) {
        activeRef.current = true
        mouseX.jump(e.clientX)
        mouseY.jump(e.clientY)
        spotlightX.jump(e.clientX)
        spotlightY.jump(e.clientY)
        setActive(true)
      } else {
        mouseX.set(e.clientX)
        mouseY.set(e.clientY)
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('mouseleave', hide)
    window.addEventListener('blur', hide)
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('mouseleave', hide)
      window.removeEventListener('blur', hide)
    }
  }, [shouldReduceMotion, mouseX, mouseY, spotlightX, spotlightY])

  if (shouldReduceMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      initial={false}
      animate={{ opacity: active ? 1 : 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="fixed top-0 left-0 -ml-[190px] -mt-[190px] w-[380px] h-[380px] rounded-full pointer-events-none z-30 mix-blend-screen"
      style={{
        x: spotlightX,
        y: spotlightY,
        background:
          'radial-gradient(circle, rgba(196, 127, 77, 0.18) 0%, rgba(196, 127, 77, 0.08) 45%, rgba(196, 127, 77, 0) 70%)',
        filter: 'blur(35px)',
      }}
    />
  )
}
