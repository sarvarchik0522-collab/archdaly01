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

/* ── Small building brand mark SVG ── */
function BuildingMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="1"  y1="19" x2="19" y2="19" stroke="#333" strokeWidth="1"/>
      <rect x="3"  y="11"  width="4" height="8" stroke="#333" strokeWidth="0.8" fill="none"/>
      <rect x="8"  y="7"   width="4" height="12" stroke="#444" strokeWidth="0.8" fill="none"/>
      <rect x="13" y="11"  width="4" height="8" stroke="#333" strokeWidth="0.8" fill="none"/>
      {/* Windows */}
      <rect x="4"  y="12.5" width="1.2" height="1.5" fill="#444"/>
      <rect x="6"  y="12.5" width="1.2" height="1.5" fill="#444"/>
      <rect x="9"  y="9"    width="1.2" height="1.5" fill="#444"/>
      <rect x="11" y="9"    width="1.2" height="1.5" fill="#444"/>
      <rect x="9"  y="12"   width="1.2" height="1.5" fill="#444"/>
      <rect x="11" y="12"   width="1.2" height="1.5" fill="#444"/>
      <rect x="14" y="12.5" width="1.2" height="1.5" fill="#444"/>
      <rect x="16" y="12.5" width="1.2" height="1.5" fill="#444"/>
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
  const { title, sub } = match?.[1] ?? { title: "Arxitektor Kundaligi", sub: "Professional boshqaruv platformasi" }

  return (
    <header
      style={{
        height: 64,
        background: "rgba(10,10,10,0.95)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        borderBottom: "1px solid #1f1f1f",
        position: "sticky",
        top: 0,
        zIndex: 30,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 1.5rem",
      }}
    >
      {/* ── Left: brand mark + title ── */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
        <BuildingMark />
        <div>
          <h1 style={{
            fontSize: "0.9rem",
            fontWeight: 600,
            color: "#f0f0f0",
            letterSpacing: "0.02em",
            margin: 0,
            fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
          }}>
            {title}
          </h1>
          <p style={{
            fontSize: "0.65rem",
            color: "#555",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            margin: 0,
          }}>
            {mounted ? dateStr : sub}
          </p>
        </div>
      </div>

      {/* ── Right: actions ── */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}>
        {/* Search button */}
        <Link href="/search">
          <button
            className="btn-ghost"
            style={{ padding: "0.375rem 0.625rem", gap: "0.375rem", fontSize: "0.75rem" }}
            title="Qidiruv"
          >
            <Search size={14} />
            {mounted && <span style={{ display: "none" }}>Search</span>}
          </button>
        </Link>

        {/* Compass-rose N mark (decorative element) */}
        <div style={{ marginLeft: "0.5rem", opacity: 0.3 }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="10" cy="10" r="8.5" stroke="#666" strokeWidth="0.6"/>
            <line x1="10" y1="2"  x2="10" y2="18" stroke="#666" strokeWidth="0.5"/>
            <line x1="2"  y1="10" x2="18" y2="10" stroke="#666" strokeWidth="0.5"/>
            <polygon points="10,2 8.5,6 11.5,6" fill="#fff"/>
            <text x="9" y="13.5" fontSize="4" fill="#aaa" fontFamily="Arial">S</text>
            <text x="2.5" y="11" fontSize="4" fill="#666" fontFamily="Arial">W</text>
            <text x="14.5" y="11" fontSize="4" fill="#666" fontFamily="Arial">E</text>
            <text x="8.5" y="5.5" fontSize="4.5" fill="#fff" fontFamily="Arial" fontWeight="bold">N</text>
          </svg>
        </div>
      </div>
    </header>
  )
}
