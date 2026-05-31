"use client"
import { useState, useEffect } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Eye, EyeOff } from "lucide-react"

/* ─────────────────────────────────────────────
   Architectural Building Elevation SVG
   8-story office building — white strokes on black
───────────────────────────────────────────── */
function BuildingElevation() {
  const floors      = 8
  const floorH      = 50
  const cols        = 5
  const winW        = 14
  const winH        = 22
  const totalH      = floors * floorH + 80   // + foundation + parapet
  const totalW      = 340
  const marginX     = 60
  const buildingW   = totalW - marginX * 2
  const colSpacing  = buildingW / (cols - 1)

  // Build window rects
  const windows: { x: number; y: number }[] = []
  for (let f = 0; f < floors; f++) {
    for (let c = 0; c < cols; c++) {
      windows.push({
        x: marginX + c * colSpacing - winW / 2,
        y: 40 + f * floorH + (floorH - winH) / 2,
      })
    }
  }

  // Dimension arrow component
  const DimArrow = ({ x, y1, y2, label }: { x: number; y1: number; y2: number; label: string }) => (
    <g>
      <line x1={x} y1={y1} x2={x} y2={y2} stroke="#444" strokeWidth="0.7"/>
      {/* arrowheads */}
      <polygon points={`${x},${y1} ${x - 3},${y1 + 6} ${x + 3},${y1 + 6}`} fill="#555"/>
      <polygon points={`${x},${y2} ${x - 3},${y2 - 6} ${x + 3},${y2 - 6}`} fill="#555"/>
      <text x={x - 8} y={(y1 + y2) / 2 + 4} fontSize="7" fill="#555" textAnchor="middle"
        style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
        {label}
      </text>
    </g>
  )

  return (
    <svg
      width="100%"
      viewBox={`0 0 ${totalW} ${totalH + 20}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ maxWidth: 380 }}
    >
      {/* Background grid */}
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5"/>
        </pattern>
      </defs>
      <rect width={totalW} height={totalH + 20} fill="url(#grid)"/>

      {/* ── Structural axis lines A B C D E ── */}
      {Array.from({ length: cols }).map((_, c) => (
        <g key={c}>
          <line
            x1={marginX + c * colSpacing} y1={30}
            x2={marginX + c * colSpacing} y2={40 + floors * floorH + 12}
            stroke="rgba(255,255,255,0.07)" strokeWidth="0.6" strokeDasharray="4 4"
          />
          <text
            x={marginX + c * colSpacing}
            y={24}
            fontSize="7.5"
            fill="#555"
            textAnchor="middle"
            style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif", letterSpacing: "0.1em" }}
          >
            {String.fromCharCode(65 + c)}
          </text>
          {/* Section mark circle */}
          <circle
            cx={marginX + c * colSpacing}
            cy={20}
            r={5}
            stroke="#444" strokeWidth="0.7" fill="none"
          />
        </g>
      ))}

      {/* ── Floor level lines + labels ── */}
      {Array.from({ length: floors + 1 }).map((_, f) => (
        <g key={f}>
          <line
            x1={marginX - 18}
            y1={40 + f * floorH}
            x2={totalW - marginX + 8}
            y2={40 + f * floorH}
            stroke={f === 0 ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.06)"}
            strokeWidth={f === 0 ? 0.8 : 0.5}
          />
          {f < floors && (
            <text
              x={marginX - 22}
              y={40 + f * floorH + floorH / 2 + 3}
              fontSize="7.5"
              fill="#444"
              textAnchor="end"
              style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}
            >
              {floors - f}F
            </text>
          )}
        </g>
      ))}

      {/* ── Building outline ── */}
      <rect
        x={marginX}
        y={40}
        width={buildingW}
        height={floors * floorH}
        stroke="#888" strokeWidth="1.2" fill="none"
      />

      {/* ── Parapet / roofline ── */}
      <rect
        x={marginX - 4}
        y={32}
        width={buildingW + 8}
        height={10}
        stroke="#666" strokeWidth="0.8" fill="none"
      />
      <line x1={marginX - 4} y1={37} x2={totalW - marginX + 4} y2={37} stroke="#444" strokeWidth="0.5"/>

      {/* ── Windows ── */}
      {windows.map((w, i) => (
        <rect
          key={i}
          x={w.x}
          y={w.y}
          width={winW}
          height={winH}
          stroke="#555" strokeWidth="0.7" fill="rgba(255,255,255,0.02)"
        />
      ))}

      {/* ── Entrance arch (center bottom) ── */}
      <rect
        x={totalW / 2 - 14}
        y={40 + (floors - 1) * floorH + 10}
        width={28}
        height={floorH - 10}
        stroke="#888" strokeWidth="0.8" fill="none"
      />
      <path
        d={`M ${totalW / 2 - 14} ${40 + (floors - 1) * floorH + 10} Q ${totalW / 2} ${40 + (floors - 1) * floorH - 4} ${totalW / 2 + 14} ${40 + (floors - 1) * floorH + 10}`}
        stroke="#aaa" strokeWidth="0.8" fill="none"
      />

      {/* ── Foundation lines ── */}
      <line
        x1={marginX - 12} y1={40 + floors * floorH + 6}
        x2={totalW - marginX + 12} y2={40 + floors * floorH + 6}
        stroke="#777" strokeWidth="1.2"
      />
      <line
        x1={marginX - 18} y1={40 + floors * floorH + 14}
        x2={totalW - marginX + 18} y2={40 + floors * floorH + 14}
        stroke="#555" strokeWidth="0.8"
      />

      {/* ── Dimension arrows (right side) ── */}
      <DimArrow
        x={totalW - marginX + 22}
        y1={40}
        y2={40 + floorH}
        label="3.2m"
      />
      <DimArrow
        x={totalW - marginX + 38}
        y1={40}
        y2={40 + floors * floorH}
        label="25.6m"
      />

      {/* ── Section cut symbols (top corners) ── */}
      {[marginX - 14, totalW - marginX + 14].map((cx, i) => (
        <g key={i}>
          <circle cx={cx} cy={16} r={6} stroke="#555" strokeWidth="0.7" fill="none"/>
          <line x1={cx - 8} y1={16} x2={cx + 8} y2={16} stroke="#555" strokeWidth="0.6"/>
          <text x={cx} y={19} fontSize="6" fill="#777" textAnchor="middle"
            style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
            {i === 0 ? "S1" : "S2"}
          </text>
        </g>
      ))}
    </svg>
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
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}>

      {/* ──────────── LEFT PANEL (55%) ──────────── */}
      <div style={{
        width: "55%",
        background: "#0a0a0a",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "3rem",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Subtle dot grid */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          pointerEvents: "none",
        }}/>

        {/* Building elevation drawing */}
        <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 380 }}>
          <BuildingElevation />
        </div>

        {/* Bottom label */}
        <div style={{ position: "absolute", bottom: "2.5rem", left: 0, right: 0, textAlign: "center", zIndex: 1 }}>
          <p style={{
            fontSize: "clamp(1.1rem, 2.5vw, 1.8rem)",
            fontWeight: 700,
            letterSpacing: "0.18em",
            color: "#ffffff",
            textTransform: "uppercase",
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
          }}>
            ARXITEKTOR KUNDALIGI
          </p>
          <p style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "#333", marginTop: "0.35rem", textTransform: "uppercase" }}>
            Professional boshqaruv platformasi
          </p>
        </div>
      </div>

      {/* ──────────── RIGHT PANEL (45%) ──────────── */}
      <div style={{
        width: "45%",
        background: "#111111",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "3rem 2.5rem",
        borderLeft: "1px solid #1a1a1a",
      }}>
        <div style={{ width: "100%", maxWidth: 380 }}>

          {/* Header */}
          <div style={{ marginBottom: "2.5rem" }}>
            <p style={{ fontSize: "0.6rem", letterSpacing: "0.25em", color: "#444", textTransform: "uppercase", marginBottom: "0.5rem" }}>
              — KIRISH
            </p>
            <h1 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#f0f0f0", letterSpacing: "0.02em", margin: 0 }}>
              Tizimga kirish
            </h1>
            <p style={{ fontSize: "0.8rem", color: "#555", marginTop: "0.5rem" }}>
              Hisob ma'lumotlaringizni kiriting
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

            {/* Email */}
            <div>
              <label style={{ display: "block", fontSize: "0.7rem", letterSpacing: "0.1em", color: "#666", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                Email
              </label>
              <input
                type="email"
                className="input-arch"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="architect@example.com"
                required
                autoComplete="email"
              />
            </div>

            {/* Password */}
            <div>
              <label style={{ display: "block", fontSize: "0.7rem", letterSpacing: "0.1em", color: "#666", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                Parol
              </label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPass ? "text" : "password"}
                  className="input-arch"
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
                    color: "#555",
                    display: "flex",
                    alignItems: "center",
                    padding: 0,
                  }}
                >
                  {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <p style={{ fontSize: "0.75rem", color: "#888", padding: "0.5rem 0.75rem", background: "#1a1a1a", border: "1px solid #333" }}>
                ✕ {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{ width: "100%", marginTop: "0.5rem", padding: "0.75rem" }}
            >
              {loading ? (
                <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: "rotate-slow 1s linear infinite" }}>
                    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                  </svg>
                  Kirish...
                </span>
              ) : "Kirish"}
            </button>
          </form>

          {/* Demo credentials */}
          <div style={{
            marginTop: "2rem",
            padding: "1rem",
            background: "#0a0a0a",
            border: "1px solid #222",
            borderLeft: "2px solid #444",
          }}>
            <p style={{ fontSize: "0.65rem", letterSpacing: "0.12em", color: "#555", textTransform: "uppercase", marginBottom: "0.625rem" }}>
              Demo ma'lumotlar
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
              <p style={{ fontSize: "0.75rem", color: "#666", fontFamily: "'Courier New', monospace" }}>
                architect@demo.com
              </p>
              <p style={{ fontSize: "0.75rem", color: "#666", fontFamily: "'Courier New', monospace" }}>
                admin123
              </p>
            </div>
          </div>

          {/* Footer mark */}
          <div style={{ marginTop: "3rem", display: "flex", alignItems: "center", gap: "0.5rem", opacity: 0.3 }}>
            <div style={{ flex: 1, height: "1px", background: "#333" }}/>
            <span style={{ fontSize: "0.6rem", letterSpacing: "0.15em", color: "#555", textTransform: "uppercase" }}>ARCH</span>
            <div style={{ flex: 1, height: "1px", background: "#333" }}/>
          </div>
        </div>
      </div>
    </div>
  )
}
