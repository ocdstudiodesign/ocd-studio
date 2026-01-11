"use client"


import { CSSProperties, useEffect, useRef, useState } from "react"

type Props = {
  state: "loading" | "transition" | "ready"
}

export default function AnimatedLogo({ state }: Props) {
  const [hovered, setHovered] = useState(false)

  const baseStyle: CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    zIndex: 10000,
    transition: "transform 1s cubic-bezier(0.77, 0, 0.175, 1)",
    willChange: "transform",
    pointerEvents: "auto", // 👈 allow hover
  }

const rotationRef = useRef(0)
const rafRef = useRef<number | null>(null)


  const style: CSSProperties =
    state === "loading"
      ? {
          ...baseStyle,
          transform: "translate(calc(50vw - 40px), calc(50vh - 40px)) scale(1)",
        }
      : {
          ...baseStyle,
          transform: "translate(32px, 32px) scale(0.55)",
        }
useEffect(() => {
  const animate = () => {
    rotationRef.current += hovered ? 0.8 : 0.25 // 👈 speed control
    const el = document.getElementById("rotating-text")
    if (el) {
      el.style.transform = `rotate(${rotationRef.current}deg)`
    }
    rafRef.current = requestAnimationFrame(animate)
  }

  rafRef.current = requestAnimationFrame(animate)

  return () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
  }
}, [hovered])

  return (
    <div
      style={style}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ROTATING TEXT */}
      {state === "ready" && (
  <svg
    id="rotating-text"
    width="180"
    height="180"
    viewBox="0 0 180 180"
    style={{
      position: "absolute",
      top: "-50px",
      left: "-50px",
      transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
      pointerEvents: "none",
    }}
  >
    <defs>
      <path
        id="circlePath"
        d="
          M 90, 90
          m -74, 0
          a 74,74 0 1,1 148,0
          a 74,74 0 1,1 -148,0
        "
      />
    </defs>

    <text
      fill="#6C5CE7"
      fontSize="18"
      letterSpacing="1.8"
      style={{ textTransform: "uppercase" }}
    >
      <textPath href="#circlePath">
        ONE CENTER DESIGN — ONE CENTER DESIGN —
      </textPath>
    </text>
  </svg>
)}



      {/* CORE LOGO */}
      <img
        src="/ocd-logo.png"
        alt="OCD Studio"
        width={80}
        height={80}
        style={{
          position: "relative",
          zIndex: 1,
          transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
          transform: hovered ? "scale(1.16)" : "scale(1)",
        }}
      />
    </div>
  )
}
