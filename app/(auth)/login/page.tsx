"use client"
import { useState, useEffect } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Eye, EyeOff } from "lucide-react"

/* ─────────────────────────────────────────────
   Doric Temple Facade SVG
   4 fluted columns, entablature, pediment, steps
───────────────────────────────────────────── */
function TempleFacade() {
  return (
    <svg viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", maxWidth: 520 }}>
      {/* Background subtle grid */}
      <defs>
        <pattern id="templeGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(44,44,42,0.04)" strokeWidth="0.5"/>
        </pattern>
      </defs>
      <rect width="600" height="500" fill="url(#templeGrid)"/>

      {/* Pediment (triangle) */}
      <path d="M100 120 L300 20 L500 120" stroke="#1A1A18" strokeWidth="2" fill="none"/>
      {/* Inner pediment line (raking cornice detail) */}
      <path d="M108 120 L300 28 L492 120" stroke="#1A1A18" strokeWidth="0.6" fill="none" opacity="0.3"/>
      {/* Pediment ornament — acroterion */}
      <path d="M296 20 Q300 14 304 20" stroke="#C8A96E" strokeWidth="1.2" fill="none"/>
      <circle cx="300" cy="14" r="2" fill="#C8A96E" opacity="0.6"/>
      {/* Corner acroteria */}
      <path d="M97 120 Q93 115 99 112" stroke="#C8A96E" strokeWidth="0.8" fill="none" opacity="0.5"/>
      <path d="M503 120 Q507 115 501 112" stroke="#C8A96E" strokeWidth="0.8" fill="none" opacity="0.5"/>

      {/* Cornice under pediment */}
      <line x1="80" y1="120" x2="520" y2="120" stroke="#1A1A18" strokeWidth="2"/>
      <line x1="85" y1="126" x2="515" y2="126" stroke="#1A1A18" strokeWidth="1"/>
      <line x1="90" y1="130" x2="510" y2="130" stroke="#C8A96E" strokeWidth="0.8" opacity="0.7"/>

      {/* Frieze band with triglyphs */}
      <rect x="90" y="130" width="420" height="40" stroke="#1A1A18" strokeWidth="1" fill="none" opacity="0.2"/>
      {/* Gold frieze line */}
      <line x1="90" y1="148" x2="510" y2="148" stroke="#C8A96E" strokeWidth="0.5" opacity="0.4"/>
      {/* Triglyphs */}
      {[100, 155, 210, 265, 320, 375, 430, 485].map((x, i) => (
        <g key={i}>
          <rect x={x} y={130} width={12} height={40} fill="#1A1A18" opacity={0.07}/>
          <line x1={x + 4}  y1={130} x2={x + 4}  y2={170} stroke="#1A1A18" strokeWidth="0.8" opacity={0.35}/>
          <line x1={x + 8}  y1={130} x2={x + 8}  y2={170} stroke="#1A1A18" strokeWidth="0.8" opacity={0.35}/>
          {/* Triglyph caps */}
          <line x1={x}      y1={130} x2={x + 12} y2={130} stroke="#1A1A18" strokeWidth="1.2" opacity={0.25}/>
        </g>
      ))}
      {/* Metopes (spaces between triglyphs) — subtle dot */}
      {[127, 182, 237, 292, 347, 402, 457].map((x, i) => (
        <circle key={i} cx={x + 12} cy={150} r="2" fill="#C8A96E" opacity="0.2"/>
      ))}

      {/* Architrave (three bands) */}
      <rect x="90" y="170" width="420" height="6"  stroke="#1A1A18" strokeWidth="0.5" fill="rgba(44,44,42,0.03)"/>
      <rect x="90" y="176" width="420" height="5"  stroke="#1A1A18" strokeWidth="0.5" fill="rgba(44,44,42,0.05)"/>
      <rect x="90" y="181" width="420" height="7"  stroke="#1A1A18" strokeWidth="0.8" fill="rgba(44,44,42,0.04)"/>

      {/* 4 Doric columns */}
      {[140, 230, 350, 440].map((x, i) => (
        <g key={i}>
          {/* Abacus */}
          <rect x={x - 22} y={188} width={44} height={6}  stroke="#1A1A18" strokeWidth="0.8" fill="rgba(44,44,42,0.04)"/>
          {/* Echinus (curved capital) */}
          <path d={`M${x - 16} 194 Q${x} 200 ${x + 16} 194`} stroke="#1A1A18" strokeWidth="0.8" fill="none"/>
          {/* Shaft */}
          <rect x={x - 14} y={200} width={28} height={204} stroke="#1A1A18" strokeWidth="1" fill="rgba(250,250,248,0.8)"/>
          {/* Fluting lines (6 lines) */}
          {[-9, -5, -1, 3, 7, 11].map((dx, j) => (
            <line key={j} x1={x + dx} y1={200} x2={x + dx} y2={404} stroke="#1A1A18" strokeWidth="0.35" opacity={0.25}/>
          ))}
          {/* Entasis (subtle curve at middle — decorative) */}
          <line x1={x - 14} y1={302} x2={x + 14} y2={302} stroke="#C8A96E" strokeWidth="0.5" opacity={0.3}/>
          {/* Base torus */}
          <rect x={x - 16} y={404} width={32} height={5} stroke="#1A1A18" strokeWidth="0.7" fill="rgba(44,44,42,0.04)"/>
          {/* Plinth */}
          <rect x={x - 20} y={409} width={40} height={6} stroke="#1A1A18" strokeWidth="1"   fill="rgba(44,44,42,0.04)"/>
        </g>
      ))}

      {/* Steps (3 levels — stylobate) */}
      <rect x="62"  y="415" width="476" height="10" stroke="#1A1A18" strokeWidth="1"   fill="rgba(44,44,42,0.03)"/>
      <rect x="42"  y="425" width="516" height="10" stroke="#1A1A18" strokeWidth="0.8" fill="rgba(44,44,42,0.03)"/>
      <rect x="22"  y="435" width="556" height="10" stroke="#1A1A18" strokeWidth="0.8" fill="rgba(44,44,42,0.03)"/>

      {/* Gold rule at bottom of stylobate */}
      <line x1="22" y1="445" x2="578" y2="445" stroke="#C8A96E" strokeWidth="0.8" opacity="0.5"/>

      {/* Greek key border at bottom */}
      <path d="M22 460 L22 472 L578 472 L578 460" stroke="#1A1A18" strokeWidth="0.7" opacity={0.2} fill="none"/>
      {/* Greek key pattern fragments */}
      {[30, 80, 130, 180, 230, 280, 330, 380, 430, 480, 530].map((x, i) => (
        <g key={i}>
          <rect x={x}     y={462} width="6" height="6" stroke="#C8A96E" strokeWidth="0.5" fill="none" opacity="0.35"/>
          <line x1={x+2}  y1={462} x2={x+2} y2={466} stroke="#C8A96E" strokeWidth="0.4" opacity="0.25"/>
          <line x1={x+4}  y1={466} x2={x+4} y2={470} stroke="#C8A96E" strokeWidth="0.4" opacity="0.25"/>
        </g>
      ))}

      {/* Dimension annotation lines */}
      <line x1="545" y1="200" x2="545" y2="404" stroke="#1A1A18" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.3"/>
      <text x="552" y="305" fontSize="9" fill="#9B978F" fontFamily="'Inter', Arial, sans-serif" opacity="0.7">15.2m</text>

      {/* Column axis markers */}
      {[140, 230, 350, 440].map((x, i) => (
        <g key={i}>
          <line x1={x} y1="185" x2={x} y2="188" stroke="#C8A96E" strokeWidth="0.8" opacity="0.5"/>
          <circle cx={x} cy="182" r="3" stroke="#C8A96E" strokeWidth="0.6" fill="none" opacity="0.4"/>
          <text x={x} y="180" fontSize="7" fill="#9B978F" textAnchor="middle" fontFamily="'Inter', Arial, sans-serif" opacity="0.6">
            {String.fromCharCode(65 + i)}
          </text>
        </g>
      ))}
    </svg>
  )
}

/* ── Frieze Divider ── */
function FriezeDivider() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", margin: "1.5rem 0" }}>
      <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, transparent, #E8E4DC)" }}/>
      <svg width="40" height="12" viewBox="0 0 40 12" fill="none">
        <rect x="16" y="2" width="8" height="8" stroke="#C8A96E" strokeWidth="0.8" fill="none" opacity="0.5"/>
        <line x1="18" y1="2" x2="18" y2="6" stroke="#C8A96E" strokeWidth="0.5" opacity="0.4"/>
        <line x1="20" y1="6" x2="20" y2="10" stroke="#C8A96E" strokeWidth="0.5" opacity="0.4"/>
      </svg>
      <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, #E8E4DC, transparent)" }}/>
    </div>
  )
}

export default function LoginPage() {
  const [email,    setEmail]    = useState("architect@demo.com")
  const [password, setPassword] = useState("admin123")
  const [showPass, setShowPass] = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState("")
  const [mounted,  setMounted]  = useState(false)
  const router = useRouter()

  useEffect(() => { setMounted(true) }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) { setError("Email va parol kiriting"); return }
    setLoading(true)
    setError("")
    try {
      const res = await signIn("credentials", { email, password, redirect: false })
      if (res?.error) {
        setError("Email yoki parol noto'g'ri")
      } else {
        router.push("/dashboard")
        router.refresh()
      }
    } finally {
      setLoading(false)
    }
  }

  if (!mounted) return null

  return (
    <div style={{
      display: "flex",
      minHeight: "100vh",
      fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
      background: "#FAFAF8",
    }}>
      {/* ──────────── LEFT PANEL (55%) — Temple ──────────── */}
      <div style={{
        width: "55%",
        background: "#F5F3EE",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "3rem",
        position: "relative",
        overflow: "hidden",
        borderRight: "1px solid #E8E4DC",
      }}>
        {/* Fine lines background */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(44,44,42,0.04) 1px, transparent 1px)",
          backgroundSize: "100% 32px",
          pointerEvents: "none",
        }}/>

        {/* Gold top accent */}
        <div style={{
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: "3px",
          background: "linear-gradient(90deg, transparent, #C8A96E 30%, #C8A96E 70%, transparent)",
        }}/>

        {/* Temple drawing */}
        <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 520 }}>
          <TempleFacade />
        </div>

        {/* Bottom label */}
        <div style={{ position: "absolute", bottom: "2.5rem", left: 0, right: 0, textAlign: "center", zIndex: 1 }}>
          <p style={{
            fontSize: "clamp(1rem, 2.2vw, 1.6rem)",
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: "#1A1A18",
            textTransform: "uppercase",
            fontFamily: "'Playfair Display', Georgia, serif",
            fontStyle: "italic",
          }}>
            ARXITEKTOR KUNDALIGI
          </p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.75rem", marginTop: "0.5rem" }}>
            <div style={{ width: 32, height: "1px", background: "#C8A96E", opacity: 0.6 }}/>
            <p style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "#9B978F", textTransform: "uppercase" }}>
              Professional Me&apos;moriy Platforma
            </p>
            <div style={{ width: 32, height: "1px", background: "#C8A96E", opacity: 0.6 }}/>
          </div>
        </div>
      </div>

      {/* ──────────── RIGHT PANEL (45%) — Login form ──────────── */}
      <div style={{
        width: "45%",
        background: "#FFFFFF",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "3rem 2.5rem",
      }}>
        <div style={{ width: "100%", maxWidth: 380 }}>

          {/* Header */}
          <div style={{ marginBottom: "2rem" }}>
            {/* Mini column marks */}
            <div style={{ display: "flex", gap: "4px", marginBottom: "1rem" }}>
              {[0,1,2].map(i => (
                <div key={i} style={{
                  width: 3, height: 24,
                  background: i === 1 ? "#C8A96E" : "#E8E4DC",
                  borderRadius: "1px",
                }}/>
              ))}
            </div>
            <p style={{ fontSize: "0.62rem", letterSpacing: "0.22em", color: "#9B978F", textTransform: "uppercase", marginBottom: "0.5rem" }}>
              — KIRISH
            </p>
            <h1 style={{
              fontSize: "1.6rem",
              fontWeight: 600,
              color: "#1A1A18",
              letterSpacing: "0.01em",
              margin: 0,
              fontFamily: "'Playfair Display', Georgia, serif",
            }}>
              Tizimga kirish
            </h1>
            <p style={{ fontSize: "0.8rem", color: "#6B6760", marginTop: "0.5rem" }}>
              Hisob ma&apos;lumotlaringizni kiriting
            </p>
          </div>

          {/* Architectural divider */}
          <FriezeDivider />

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

            {/* Email */}
            <div>
              <label style={{
                display: "block",
                fontSize: "0.68rem",
                letterSpacing: "0.1em",
                color: "#6B6760",
                textTransform: "uppercase",
                marginBottom: "0.5rem",
              }}>
                Email
              </label>
              <input
                type="email"
                className="input-neo"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="architect@example.com"
                required
                autoComplete="email"
              />
            </div>

            {/* Password */}
            <div>
              <label style={{
                display: "block",
                fontSize: "0.68rem",
                letterSpacing: "0.1em",
                color: "#6B6760",
                textTransform: "uppercase",
                marginBottom: "0.5rem",
              }}>
                Parol
              </label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPass ? "text" : "password"}
                  className="input-neo"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
                  style={{ paddingRight: "2.5rem" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: "absolute",
                    right: "0.75rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#9B978F",
                    display: "flex",
                    alignItems: "center",
                    padding: 0,
                  }}
                >
                  {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <p style={{
                fontSize: "0.75rem",
                color: "#1A1A18",
                padding: "0.625rem 0.75rem",
                background: "#F5F3EE",
                border: "1px solid #E8E4DC",
                borderLeft: "3px solid #C8A96E",
              }}>
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-neo-dark"
              style={{ width: "100%", marginTop: "0.5rem", padding: "0.75rem 1.25rem" }}
            >
              {loading ? (
                <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: "spin 1s linear infinite" }}>
                    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                  </svg>
                  Kirish...
                </span>
              ) : "Kirish"}
            </button>
          </form>

          {/* Demo credentials */}
          <div style={{
            marginTop: "1.75rem",
            padding: "1rem 1.125rem",
            background: "#F5F3EE",
            border: "1px solid #E8E4DC",
            borderTop: "2px solid #C8A96E",
          }}>
            <p style={{
              fontSize: "0.62rem",
              letterSpacing: "0.12em",
              color: "#9B978F",
              textTransform: "uppercase",
              marginBottom: "0.625rem",
            }}>
              Demo ma&apos;lumotlar
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
              <p style={{ fontSize: "0.75rem", color: "#6B6760", fontFamily: "'Courier New', monospace" }}>
                architect@demo.com
              </p>
              <p style={{ fontSize: "0.75rem", color: "#6B6760", fontFamily: "'Courier New', monospace" }}>
                admin123
              </p>
            </div>
          </div>

          {/* Footer mark */}
          <FriezeDivider />
          <div style={{ textAlign: "center" }}>
            <p style={{
              fontSize: "0.6rem",
              letterSpacing: "0.18em",
              color: "#C8A96E",
              textTransform: "uppercase",
              opacity: 0.6,
            }}>
              ARXITEKTOR KUNDALIGI
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
