"use client"

import React from "react"
import type { LucideIcon } from "lucide-react"

interface GlassEffectProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  href?: string
  target?: string
}

interface DockIcon {
  icon: LucideIcon
  alt: string
  onClick?: () => void
}

const GlassEffect: React.FC<GlassEffectProps> = ({
  children,
  className = "",
  style = {},
  href,
  target = "_blank",
}) => {
  const glassStyle = {
    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
    transitionTimingFunction: "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
    ...style,
  }

  const content = (
    <div
      className={`relative flex font-medium overflow-hidden text-white/90 cursor-pointer transition-all duration-500 hover:text-white ${className}`}
      style={glassStyle}
    >
      <div
        className="absolute inset-0 z-0 overflow-hidden rounded-inherit"
        style={{
          backdropFilter: "blur(12px)",
          filter: "url(#glass-distortion)",
          isolation: "isolate",
        }}
      />
      <div
        className="absolute inset-0 z-10 rounded-inherit border border-white/10"
        style={{ background: "rgba(255, 255, 255, 0.05)" }}
      />
      <div className="relative z-30 w-full h-full flex items-center justify-center p-1">
        {children}
      </div>
    </div>
  )

  return href ? (
    <a href={href} target={target} rel="noopener noreferrer" className="block">
      {content}
    </a>
  ) : (
    content
  )
}

export const GlassDock: React.FC<{ icons: DockIcon[]; href?: string; vertical?: boolean }> = ({
  icons,
  href,
  vertical = false,
}) => (
  <GlassEffect
    href={href}
    className={`rounded-full p-2 ${vertical ? "h-auto" : "w-auto"}`}
  >
    <div className={`flex ${vertical ? "flex-col" : "flex-row"} items-center justify-center gap-2 rounded-full p-2 overflow-hidden`}>
      {icons.map((item, index) => {
        const Icon = item.icon
        return (
          <div
            key={index}
            className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-all duration-300 cursor-pointer group"
            onClick={item.onClick}
          >
            <Icon 
              className="w-8 h-8 text-white/70 transition-all duration-300 group-hover:scale-110 group-hover:text-white" 
            />
          </div>
        )
      })}
    </div>
  </GlassEffect>
)

export const GlassButton: React.FC<{ children: React.ReactNode; href?: string }> = ({
  children,
  href,
}) => (
  <GlassEffect
    href={href}
    className="rounded-full px-8 py-4 hover:px-9 hover:py-5 transition-all duration-500 overflow-hidden"
  >
    <div className="transition-all duration-300 hover:scale-95 leading-none">
      {children}
    </div>
  </GlassEffect>
)

export const GlassFilter: React.FC = () => (
  <svg className="hidden">
    <filter
      id="glass-distortion"
      x="0%"
      y="0%"
      width="100%"
      height="100%"
      filterUnits="objectBoundingBox"
    >
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.005 0.015"
        numOctaves="2"
        seed="42"
        result="turbulence"
      />
      <feComponentTransfer in="turbulence" result="mapped">
        <feFuncR type="gamma" amplitude="1" exponent="1.5" offset="0" />
        <feFuncG type="gamma" amplitude="0" exponent="1" offset="0" />
        <feFuncB type="gamma" amplitude="0" exponent="1" offset="0" />
      </feComponentTransfer>
      <feGaussianBlur in="turbulence" stdDeviation="5" result="softMap" />
      <feSpecularLighting
        in="softMap"
        surfaceScale="8"
        specularConstant="1.2"
        specularExponent="120"
        lightingColor="white"
        result="specLight"
      >
        <fePointLight x="-100" y="-100" z="400" />
      </feSpecularLighting>
      <feComposite
        in="specLight"
        operator="arithmetic"
        k1="0"
        k2="1"
        k3="1"
        k4="0"
        result="litImage"
      />
      <feDisplacementMap
        in2="softMap"
        in="SourceGraphic"
        scale="25"
        xChannelSelector="R"
        yChannelSelector="G"
      />
    </filter>
  </svg>
)
