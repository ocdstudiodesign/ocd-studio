"use client"

import ParticlesBackground from "@/app/components/ParticlesBackground"
import AnimatedLogo from "@/app/components/AnimatedLogo"


import { useEffect, useRef, useState } from "react"

export default function Home() {
  const [logoState, setLogoState] = useState<
  "loading" | "transition" | "ready"
>("loading")

  const [showLoader, setShowLoader] = useState(true)
  const [showSite, setShowSite] = useState(false)
  const [progress, setProgress] = useState(0)
  const heroRef = useRef<HTMLDivElement | null>(null)
const [scrollProgress, setScrollProgress] = useState(0)

useEffect(() => {
  const onScroll = () => {
    if (!heroRef.current) return

    const rect = heroRef.current.getBoundingClientRect()
    const progress = Math.min(
      Math.max(-rect.top / rect.height, 0),
      1
    )

    setScrollProgress(progress)
  }

  window.addEventListener("scroll", onScroll)
  return () => window.removeEventListener("scroll", onScroll)
}, [])

  useEffect(() => {
  let count = 0

  const counter = setInterval(() => {
    count += 1
    setProgress(count)

    if (count >= 99) {
      clearInterval(counter)

      // Start logo movement
      setLogoState("transition")

      // After logo animation finishes
      setTimeout(() => {
        setLogoState("ready")
        setShowLoader(false)
        setShowSite(true)
      }, 1800)
    }
  }, 18)

  return () => {
    clearInterval(counter)
  }
}, [])



  return (
    <> 
    
    <AnimatedLogo state={logoState} />

{/* LOADER */}
{showLoader && (
  <div
    style={{
      position: "fixed",
      inset: 0,
      zIndex: 9999,
      overflow: "hidden",
      background: "#000", // 👈 static background
    }}
  >
    {/* MOVING WIPE */}
    <div
  style={{
    position: "absolute",
    inset: 0,
    background: "#6C5CE7",
    animation: "wipe 1.8s cubic-bezier(0.77, 0, 0.175, 1) forwards",
    zIndex: 1,
  }}
/>


    {/* CENTER CONTENT */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        zIndex: 2,
      }}
    >

<div
  style={{
    position: "fixed",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    zIndex: 10001,
    pointerEvents: "none",
  }}
>
  {/* spacer for logo */}
  <div style={{ height: "112px" }} />

  {/* counter */}
  {logoState === "loading" && (
  <div
    style={{
      fontSize: "18px",
      letterSpacing: "1px",
      fontVariantNumeric: "tabular-nums",
      marginTop: "18px",
      opacity: 0.9,
    }}
  >
    {progress.toString().padStart(2, "0")}%
  </div>
)}
 </div>
 </div>
  </div>
)}


      {/* MAIN SITE (loads AFTER loader) */}
      {showSite && (
        <main
          style={{
            minHeight: "100vh",
            background: "#000",
            color: "#fff",
            opacity: 0,
            animation: "fadeIn 0.8s ease forwards",
          }}
        >
          {/* Header */}
          <header
            style={{
              position: "absolute",
              top: "40px",
              left: "40px",
            }}
          >
            <img
              src="/ocd-logo.png"
              alt="OCD Studio Logo"
              width={54}
              height={54}
            />
          </header>

          {/* HERO SECTION */}
          
<section
  style={{
    position: "relative",
    minHeight: "100vh",
    background: "#000",
    color: "#fff",
    overflow: "hidden",
  }}
>
{/* 🔹 LAYER 1: PARTICLES (BACKGROUND) */}
  <ParticlesBackground />

{/* LAYER 2: MULTI-POINT GRADIENT GLOW */}
<div
  style={{
    position: "absolute",
    inset: 0,
    background: `
      radial-gradient(
        900px 500px at 20% 20%,
        rgba(108,92,231,0.18),
        transparent 70%
      ),
      radial-gradient(
        800px 600px at 80% 30%,
        rgba(140,130,255,0.14),
        transparent 70%
      ),
      radial-gradient(
        1200px 700px at 50% 100%,
        rgba(108,92,231,0.22),
        transparent 75%
      )
    `,
    zIndex: 0,
    pointerEvents: "none",
  }}
/>

{/* LAYER 3: SPLIT RADIAL LINE PATTERN */}
<div
  style={{
    position: "absolute",
    inset: 0,
    backgroundImage: `
      repeating-linear-gradient(
        -35deg,
        rgba(255,255,255,0.035) 0px,
        rgba(255,255,255,0.035) 1px,
        transparent 1px,
        transparent 18px
      ),
      repeating-linear-gradient(
        35deg,
        rgba(255,255,255,0.035) 0px,
        rgba(255,255,255,0.035) 1px,
        transparent 1px,
        transparent 18px
      )
    `,
    maskImage:
      "radial-gradient(circle at 50% 100%, black 0%, transparent 65%)",
    WebkitMaskImage:
      "radial-gradient(circle at 50% 100%, black 0%, transparent 65%)",
    zIndex: 0,
    pointerEvents: "none",
  }}
/>




  {/* 🔹 LAYER 4: ALL HERO CONTENT */}
  <div
  ref={heroRef}
  style={{
    position: "relative",
    zIndex: 1,
    transform: `
      translateY(${scrollProgress * -60}px)
      scale(${1 - scrollProgress * 0.12})
    `,
    opacity: 1 - scrollProgress * 0.4,
    transition: "transform 0.1s linear, opacity 0.1s linear",
    willChange: "transform, opacity",
  }}
>
 
 


  {/* TOP-CENTER STICKY NAV (STATIC POSITION FOR STEP 1) */}
  <div
    style={{
      position: "absolute",
      top: "28px",
      left: "50%",
      transform: "translateX(-50%)",
      padding: "8px 20px",
      borderRadius: "999px",
      background: "rgba(255,255,255,0.06)",
      backdropFilter: "blur(12px)",
      display: "flex",
      gap: "24px",
      fontSize: "14px",
      opacity: 0.9,
    }}
  >
    <span>Work</span>
    <span>Services</span>
    <span>Studio</span>
    <span>Contact</span>
  </div>

  {/* CENTER CONTENT */}
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      padding: "0 24px",
    }}
  >
    {/* Eyebrow */}
    <p
      style={{
        fontSize: "14px",
        letterSpacing: "1px",
        opacity: 0.6,
        marginBottom: "20px",
      }}
    >
      OCD Studio®
    </p>

    {/* MAIN HEADING */}
    <h1
  style={{
    fontSize: "clamp(48px, 8vw, 96px)",
    lineHeight: "1.05",
    letterSpacing: "-1.5px",
    fontWeight: 500,
    margin: 0,
  }}
>
  Hi, I'm Yash{" "}
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      height: "0.9em",
      minWidth: "2.8em",
      padding: "0 0.15em",
      margin: "0 0.1em",
      borderRadius: "999px",
      overflow: "hidden",
      verticalAlign: "middle",
      background: "#634fed",
    }}
  >
    <img
      src="https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=800&auto=format&fit=crop"
      alt="Design focus"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  </span>{" "}
  <br />
  Designing Digital
  <br />
  Experiences
</h1>


    {/* SUB HEADING */}
    <p
      style={{
        maxWidth: "520px",
        marginTop: "28px",
        fontSize: "16px",
        lineHeight: "1.6",
        opacity: 0.75,
      }}
    >
      UI/UX and product design studio crafting clear,
      intentional interfaces that scale with purpose.
    </p>
  </div>
  </div>
</section>

        </main>
      )}

      {/* GLOBAL ANIMATIONS */}
      <style jsx global>{`
        @keyframes wipe {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-100%);
          }
        }

        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }
         @keyframes rotateText {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
      `}</style>
    </>
  )
}
