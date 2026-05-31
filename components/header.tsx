"use client"
import { usePathname } from "next/navigation"
import { Search } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

const TITLES: Record<string, { title: string; sub: string }> = {
  "/dashboard": { title: "Dashboard",          sub: "Bosh sahifa" },
  "/projects":  { title: "Loyihalar",           sub: "Arxitektura loyihalari" },
  "/diary":     { title: "Kundalik",            sub: "Ish kundaligi" },
  "/clients":   { title: "Mijozlar",            sub: "CRM — Mijozlar bazasi" },
  "/tasks":     { title: "Vazifalar",           sub: "Kanban doska" },
  "/documents": { title: "Hujjatlar",           sub: "Hujjatlar markazi" },
  "/finance":   { title: "Moliya",              sub: "Daromad va xarajatlar" },
  "/search":    { title: "Qidiruv",             sub: "Global qidiruv" },
  "/profile":   { title: "Profil",              sub: "Hisob sozlamalari" },
}

/* ── Mini Pediment SVG ── */
function PedimentMark() {
  return (
    <svg width="28" height="22" viewBox="0 0 28 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Pediment triangle */}
      <path d="M4 14 L14 3 L24 14" stroke="#1A1A18" strokeWidth="1.2" fill="none"/>
      {/* Cornice line */}
      <line x1="2" y1="14" x2="26" y2="14" stroke="#1A1A18" strokeWidth="1"/>
      <line x1="3" y1="16" x2="25" y2="16" stroke="#C8A96E" strokeWidth="0.6" opacity="0.7"/>
      {/* Frieze band */}
      <rect x="3" y="16" width="22" height="5" stroke="#1A1A18" strokeWidth="0.5" fill="none" opacity="0.4"/>
      {/* Two mini columns */}
      <line x1="8"  y1="21" x2="8"  y2="14" stroke="#1A1A18" strokeWidth="0.8"/>
      <line x1="20" y1="21" x2="20" y2="14" stroke="#1A1A18" strokeWidth="0.8"/>
      {/* Steps */}
      <line x1="1"  y1="22" x2="27" y2="22" stroke="#1A1A18" strokeWidth="0.8"/>
    </svg>
  )
}

/* ── Frieze SVG ornament ── */
function FriezeLine({ width = 120 }: { width?: number }) {
  return (
    <svg width={width} height="8" viewBox={`0 0 ${width} 8`} fill="none">
      <line x1="0" y1="4" x2={width} y2="4" stroke="#C8A96E" strokeWidth="0.7" opacity="0.5"/>
      {Array.from({ length: Math.floor(width / 20) }).map((_, i) => (
        <rect key={i} x={i * 20 + 8} y="2" width="4" height="4" fill="#C8A96E" opacity="0.3"/>
      ))}
    </svg>
  )
}

export function Header() {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  const [dateStr, setDateStr] = useState("")

  useEffect(() => {
    setMounted(true)
    setDateStr(
      new Date().toLocaleDateString("uz-UZ", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    )
  }, [])

  const match = Object.entries(TITLES).find(
    ([k]) => pathname === k || pathname.startsWith(k + "/")
  )
  const { title, sub } = match?.[1] ?? { title: "Arxitektor Kundaligi", sub: "Professional platforma" }

  return (
    <header
      style={{
        height: 64,
        background: "rgba(255,255,255,0.97)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid #E8E4DC",
        borderTop: "2px solid #C8A96E",
        position: "sticky",
        top: 0,
        zIndex: 30,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 1.5rem",
      }}
    >
      {/* ── Left: pediment mark + title ── */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
        <PedimentMark />
        <div>
          <h1 style={{
            fontSize: "0.95rem",
            fontWeight: 600,
            color: "#1A1A18",
            letterSpacing: "0.02em",
            margin: 0,
            fontFamily: "'Playfair Display', Georgia, serif",
          }}>
            {title}
          </h1>
          <p style={{
            fontSize: "0.62rem",
            color: "#9B978F",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            margin: 0,
          }}>
            {mounted ? dateStr : sub}
          </p>
        </div>
      </div>

      {/* ── Center: frieze ornament (decorative, hidden on mobile) ── */}
      {mounted && (
        <div style={{ display: "flex", alignItems: "center", opacity: 0.7 }}>
          <FriezeLine width={100} />
        </div>
      )}

      {/* ── Right: search action ── */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <Link href="/search">
          <button
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.375rem",
              background: "transparent",
              color: "#6B6760",
              border: "1px solid #E8E4DC",
              borderRadius: "1px",
              padding: "0.375rem 0.75rem",
              fontSize: "0.75rem",
              fontWeight: 400,
              cursor: "pointer",
              transition: "all 0.15s ease",
            }}
            className="hover:border-[#D4CFC5] hover:text-[#1A1A18] hover:bg-[#F5F3EE] transition-colors"
            title="Qidiruv"
          >
            <Search size={13} />
            <span style={{ display: mounted ? "inline" : "none" }}>Qidiruv</span>
          </button>
        </Link>

        {/* Architectural compass rose (decorative) */}
        <div style={{ opacity: 0.25, marginLeft: "0.25rem" }}>
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="8.5" stroke="#1A1A18" strokeWidth="0.6"/>
            <line x1="10" y1="2"  x2="10" y2="18" stroke="#1A1A18" strokeWidth="0.5"/>
            <line x1="2"  y1="10" x2="18" y2="10" stroke="#1A1A18" strokeWidth="0.5"/>
            <polygon points="10,2 8.5,6 11.5,6" fill="#1A1A18"/>
          </svg>
        </div>
      </div>
    </header>
  )
}
