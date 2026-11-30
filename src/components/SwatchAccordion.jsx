import { useState, useRef, useEffect, useCallback } from 'react'
import { useInView } from 'framer-motion'

function PlusIcon({ className }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M7 2.5V11.5M2.5 7H11.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function pad2(n) {
  return n < 9 ? `0${n + 1}` : `${n + 1}`
}

export default function SwatchAccordion({
  items,
  initialOpen = 0,
  trigger = 'hover',
  height = '520px',
}) {
  const rootRef = useRef(null)
  useInView(rootRef, { margin: '0px 0px -10% 0px' })
  const hoverTimer = useRef(null)

  const [active, setActive] = useState(initialOpen)

  const handleOpen = useCallback((index) => {
    setActive(index)
  }, [])

  const onStripEnter = (e, index) => {
    if (trigger !== 'hover' || e.pointerType !== 'mouse') return
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => {
      hoverTimer.current = null
      handleOpen(index)
    }, 90)
  }

  const onStripLeave = () => {
    if (hoverTimer.current) {
      window.clearTimeout(hoverTimer.current)
      hoverTimer.current = null
    }
  }

  useEffect(() => {
    return () => {
      if (hoverTimer.current) window.clearTimeout(hoverTimer.current)
    }
  }, [])

  return (
    <div
      ref={rootRef}
      className="swa-container relative w-full select-none"
      style={{ height }}
    >
      <div className="flex flex-col md:flex-row gap-2.5 w-full h-full">
        {items.map((item, index) => {
          const isOpen = index === active

          return (
            <div
              key={item.title}
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              aria-label={`${item.title} - ${isOpen ? 'Expanded' : 'Collapsed'}`}
              onPointerEnter={(e) => onStripEnter(e, index)}
              onPointerLeave={onStripLeave}
              onClick={() => handleOpen(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  handleOpen(index)
                }
              }}
              className={`relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111] ${
                isOpen
                  ? 'flex-[5] min-w-0 md:min-h-0'
                  : 'flex-[1] min-w-[72px] md:min-w-[80px] h-[72px] md:h-full shrink-0'
              }`}
              style={{
                backgroundColor: item.color || '#202020',
              }}
            >
              {/* Background Media with Dark Gradient / Scrim */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className={`w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? 'scale-100' : 'scale-110'
                  }`}
                  loading="lazy"
                />
                {/* Scrim Overlay */}
                <div
                  className={`absolute inset-0 transition-opacity duration-700 pointer-events-none ${
                    isOpen
                      ? 'bg-gradient-to-t from-[#111] via-[#111]/70 to-[#111]/30 opacity-95'
                      : 'bg-black/60 hover:bg-black/40 opacity-80'
                  }`}
                />
              </div>

              {/* Sub-Border Glow */}
              <div className="absolute inset-0 rounded-2xl border border-white/15 pointer-events-none z-10" />

              {/* CLOSED STATE: Number, Vertical Title, Plus Icon (Desktop: Vertical Column, Mobile: Horizontal Bar) */}
              <div
                className={`absolute inset-0 z-20 flex md:flex-col items-center justify-between p-4 sm:p-6 transition-all duration-500 pointer-events-none ${
                  isOpen ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
                }`}
              >
                {/* Number */}
                <span className="font-['Bebas_Neue'] text-lg sm:text-xl text-[#f4f0ea]/80 tracking-wider">
                  {pad2(index)}
                </span>

                {/* Vertical / Horizontal Title */}
                <span className="font-['Bebas_Neue'] text-base sm:text-lg md:text-xl text-[#f4f0ea] tracking-wider md:[writing-mode:vertical-rl] md:rotate-180 truncate">
                  {item.title}
                </span>

                {/* Plus Circle */}
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-[#f4f0ea] transition-transform duration-300 hover:rotate-90">
                  <PlusIcon className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* OPEN STATE: Content & Full Details */}
              <div
                className={`absolute inset-0 z-20 flex flex-col justify-between p-6 sm:p-8 md:p-10 transition-all duration-700 ${
                  isOpen
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 translate-y-4 pointer-events-none'
                }`}
              >
                {/* Top: Number + Tags */}
                <div className="flex items-center justify-between gap-4">
                  <span className="font-['Bebas_Neue'] text-2xl text-[#c47f4d] tracking-widest">
                    {pad2(index)}
                  </span>

                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-white/15 backdrop-blur-md border border-white/20 text-[#f4f0ea]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bottom: Title, Description, Button */}
                <div className="max-w-[540px] mt-auto">
                  <h3 className="font-['Bebas_Neue'] text-3xl sm:text-4xl md:text-5xl text-[#f4f0ea] leading-none mb-3 tracking-wide">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#b5ada4] leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {item.buttonText && (
                    <a
                      href={item.link || '#programs'}
                      tabIndex={isOpen ? 0 : -1}
                      className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#c47f4d] text-[#111] font-bold text-xs tracking-wider uppercase hover:bg-[#d88f5d] transition-all hover:scale-105 active:scale-95 shadow-lg shadow-[#c47f4d]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f0ea]"
                    >
                      <span>{item.buttonText}</span>
                      <ArrowIcon />
                    </a>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
