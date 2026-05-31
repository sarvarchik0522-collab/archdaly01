"use client"
import Link from "next/link"
import { ArrowRight, FolderKanban, Users, CheckSquare, TrendingUp, Clock, BookOpen } from "lucide-react"
import { cn, formatDate, formatCurrency, PROJECT_STATUSES } from "@/lib/utils"

/* ─────────────────────────────────────────────
   Dashboard Hero — wireframe building SVG
───────────────────────────────────────────── */
function HeroBuilding() {
  const floors = 5
  const floorH = 36
  const buildW = 220
  const startY = 20
  const winCols = 5
  const winRows = floors
  const winW = 18, winH = 18
  const colSpacing = buildW / (winCols + 1)

  return (
    <svg
      width="100%"
      viewBox="0 0 300 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ maxWidth: 300, opacity: 0.6 }}
    >
      {/* Grid */}
      <defs>
        <pattern id="heroGrid" width="15" height="15" patternUnits="userSpaceOnUse">
          <path d="M 15 0 L 0 0 0 15" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5"/>
        </pattern>
      </defs>
      <rect width="300" height="240" fill="url(#heroGrid)"/>

      {/* Building outline */}
      <rect
        x={40} y={startY}
        width={buildW} height={floors * floorH}
        stroke="#555" strokeWidth="1" fill="none"
      />

      {/* Floor lines */}
      {Array.from({ length: floors - 1 }).map((_, f) => (
        <line
          key={f}
          x1={40} y1={startY + (f + 1) * floorH}
          x2={40 + buildW} y2={startY + (f + 1) * floorH}
          stroke="#333" strokeWidth="0.6"
        />
      ))}

      {/* Windows */}
      {Array.from({ length: winRows }).map((_, row) =>
        Array.from({ length: winCols }).map((_, col) => (
          <rect
            key={`${row}-${col}`}
            x={40 + (col + 1) * colSpacing - winW / 2}
            y={startY + row * floorH + (floorH - winH) / 2}
            width={winW} height={winH}
            stroke="#444" strokeWidth="0.7" fill="none"
          />
        ))
      )}

      {/* Entrance */}
      <rect
        x={150 - 15} y={startY + (floors - 1) * floorH + 8}
        width={30} height={floorH - 8}
        stroke="#666" strokeWidth="0.8" fill="none"
      />
      <path
        d={`M ${150 - 15} ${startY + (floors - 1) * floorH + 8} Q 150 ${startY + (floors - 1) * floorH - 2} ${150 + 15} ${startY + (floors - 1) * floorH + 8}`}
        stroke="#888" strokeWidth="0.7" fill="none"
      />

      {/* Roofline / parapet */}
      <rect x={36} y={startY - 8} width={buildW + 8} height={10} stroke="#444" strokeWidth="0.7" fill="none"/>

      {/* Foundation */}
      <line x1={30} y1={startY + floors * floorH + 4} x2={270} y2={startY + floors * floorH + 4} stroke="#666" strokeWidth="1"/>
      <line x1={20} y1={startY + floors * floorH + 10} x2={280} y2={startY + floors * floorH + 10} stroke="#444" strokeWidth="0.6"/>

      {/* Dimension lines */}
      <line x1={270} y1={startY} x2={270} y2={startY + floors * floorH} stroke="#333" strokeWidth="0.6"/>
      <text x={276} y={startY + floors * floorH / 2 + 4} fontSize="7" fill="#444"
        style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
        18m
      </text>
      {/* Left axis label */}
      <line x1={34} y1={startY} x2={34} y2={startY + floors * floorH} stroke="#2a2a2a" strokeWidth="0.5" strokeDasharray="3 3"/>

      {/* Section mark */}
      <circle cx={42} cy={14} r={5} stroke="#333" strokeWidth="0.6" fill="none"/>
      <text x={42} y={17} fontSize="5.5" fill="#444" textAnchor="middle"
        style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>S</text>
    </svg>
  )
}

/* ─────────────────────────────────────────────
   Types
───────────────────────────────────────────── */
interface DashboardClientProps {
  userName: string
  stats: {
    title: string
    value: string | number
    sub: string
    icon: "projects" | "clients" | "tasks" | "finance"
    href: string
  }[]
  todayTasks: { id: string; title: string; status: string; priority: string }[]
  projects: { id: string; name: string; status: string; deadline: Date | null }[]
  diaries: { id: string; title: string; date: Date; description: string | null }[]
  projectStatusCounts: Record<string, number>
}

const ICON_MAP = {
  projects: FolderKanban,
  clients: Users,
  tasks: CheckSquare,
  finance: TrendingUp,
}

export function DashboardClient({
  userName,
  stats,
  todayTasks,
  projects,
  diaries,
  projectStatusCounts,
}: DashboardClientProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

      {/* ── Hero Section ── */}
      <div style={{
        background: "#0a0a0a",
        border: "1px solid #1f1f1f",
        padding: "2rem 2rem 1.5rem",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: "2rem",
        position: "relative",
        overflow: "hidden",
        minHeight: 160,
      }}>
        {/* Arch-grid overlay */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          pointerEvents: "none",
        }}/>

        {/* Text */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <p style={{ fontSize: "0.6rem", letterSpacing: "0.2em", color: "#444", textTransform: "uppercase", marginBottom: "0.5rem" }}>
            — BOSH SAHIFA
          </p>
          <h2 style={{
            fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)",
            fontWeight: 700,
            color: "#f0f0f0",
            letterSpacing: "0.02em",
            margin: 0,
            fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
          }}>
            Xayrli kun, {userName}
          </h2>
          <p style={{ fontSize: "0.8rem", color: "#555", marginTop: "0.5rem" }}>
            Loyihalaringiz jarayoni va kundalik vazifalar
          </p>

          {/* Stats pills */}
          <div style={{ display: "flex", gap: "0.625rem", marginTop: "1.25rem", flexWrap: "wrap" }}>
            {stats.slice(0, 3).map(s => (
              <div key={s.title} style={{
                padding: "0.3rem 0.75rem",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid #222",
                fontSize: "0.7rem",
                color: "#888",
                letterSpacing: "0.05em",
              }}>
                <span style={{ color: "#ccc", fontWeight: 600 }}>{s.value}</span>
                {" "}{s.title}
              </div>
            ))}
          </div>
        </div>

        {/* Building wireframe */}
        <div style={{ position: "relative", zIndex: 1, flexShrink: 0, display: "flex", alignItems: "flex-end" }}>
          <HeroBuilding />
        </div>
      </div>

      {/* ── 4 Stat Cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }}
        className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(s => {
          const Icon = ICON_MAP[s.icon]
          return (
            <Link key={s.title} href={s.href} style={{ textDecoration: "none" }}>
              <div className="stat-card" style={{ cursor: "pointer" }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                  <div>
                    <p style={{ fontSize: "0.65rem", letterSpacing: "0.1em", color: "#555", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                      {s.title}
                    </p>
                    <p style={{
                      fontSize: typeof s.value === "string" && s.value.length > 6 ? "1.1rem" : "2rem",
                      fontWeight: 700,
                      color: "#f0f0f0",
                      lineHeight: 1,
                      margin: "0 0 0.375rem 0",
                      fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
                    }}>
                      {s.value}
                    </p>
                    <p style={{ fontSize: "0.7rem", color: "#444" }}>{s.sub}</p>
                  </div>
                  <div style={{
                    width: 36, height: 36,
                    background: "#0a0a0a",
                    border: "1px solid #2a2a2a",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Icon size={16} color="#555" />
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {/* ── 3 Column Cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>

        {/* Today Tasks */}
        <div className="arch-card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
            <Clock size={14} color="#666" />
            <span style={{ fontSize: "0.7rem", letterSpacing: "0.1em", color: "#666", textTransform: "uppercase" }}>
              Bugungi Deadline
            </span>
            {todayTasks.length > 0 && (
              <span style={{
                marginLeft: "auto",
                fontSize: "0.65rem",
                padding: "0.15rem 0.5rem",
                background: "#1a1a1a",
                border: "1px solid #333",
                color: "#888",
              }}>
                {todayTasks.length}
              </span>
            )}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
            {todayTasks.length === 0 ? (
              <p style={{ fontSize: "0.8rem", color: "#333", textAlign: "center", padding: "1.5rem 0" }}>
                Bugun deadline yo'q
              </p>
            ) : todayTasks.map(t => (
              <div key={t.id} className="task-card" style={{ borderLeftColor: t.priority === "HIGH" ? "#fff" : "#444" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                  <div style={{
                    width: 6, height: 6,
                    background: t.priority === "HIGH" ? "#fff" : t.priority === "MEDIUM" ? "#888" : "#444",
                    flexShrink: 0,
                  }}/>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontSize: "0.78rem", fontWeight: 500, color: "#e0e0e0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {t.title}
                    </p>
                    <p style={{ fontSize: "0.65rem", color: "#555" }}>
                      {t.status === "DONE" ? "Bajarildi" : t.status === "IN_PROGRESS" ? "Jarayonda" : "Kutilmoqda"}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Link href="/tasks" style={{ textDecoration: "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.3rem", marginTop: "0.75rem", fontSize: "0.7rem", color: "#444", letterSpacing: "0.08em" }}
              className="hover:text-[#aaa] transition-colors">
              BARCHASI <ArrowRight size={10} />
            </div>
          </Link>
        </div>

        {/* Active Projects */}
        <div className="arch-card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
            <FolderKanban size={14} color="#666" />
            <span style={{ fontSize: "0.7rem", letterSpacing: "0.1em", color: "#666", textTransform: "uppercase" }}>
              Faol Loyihalar
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
            {projects.filter(p => p.status !== "COMPLETED").slice(0, 5).map(p => {
              const st = PROJECT_STATUSES[p.status as keyof typeof PROJECT_STATUSES]
              const overdue = p.deadline && new Date(p.deadline) < new Date() && p.status !== "COMPLETED"
              return (
                <Link key={p.id} href={`/projects/${p.id}`} style={{ textDecoration: "none" }}>
                  <div style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "0.4rem 0",
                    borderBottom: "1px solid #1a1a1a",
                    cursor: "pointer",
                  }}
                    className="hover:bg-[rgba(255,255,255,0.02)] transition-colors"
                  >
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <p style={{ fontSize: "0.78rem", fontWeight: 500, color: "#d0d0d0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {p.name}
                      </p>
                      {p.deadline && (
                        <p style={{ fontSize: "0.65rem", color: overdue ? "#888" : "#444" }}>
                          {overdue ? "Muddati o'tgan · " : ""}{formatDate(p.deadline)}
                        </p>
                      )}
                    </div>
                    <span style={{
                      fontSize: "0.6rem",
                      padding: "0.15rem 0.4rem",
                      background: "#1a1a1a",
                      border: "1px solid #2a2a2a",
                      color: "#666",
                      letterSpacing: "0.05em",
                      flexShrink: 0,
                      marginLeft: "0.5rem",
                    }}>
                      {st?.label}
                    </span>
                  </div>
                </Link>
              )
            })}
            {projects.filter(p => p.status !== "COMPLETED").length === 0 && (
              <p style={{ fontSize: "0.8rem", color: "#333", textAlign: "center", padding: "1.5rem 0" }}>
                Faol loyiha yo'q
              </p>
            )}
          </div>
          <Link href="/projects" style={{ textDecoration: "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.3rem", marginTop: "0.75rem", fontSize: "0.7rem", color: "#444", letterSpacing: "0.08em" }}
              className="hover:text-[#aaa] transition-colors">
              BARCHASI <ArrowRight size={10} />
            </div>
          </Link>
        </div>

        {/* Diary */}
        <div className="arch-card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
            <BookOpen size={14} color="#666" />
            <span style={{ fontSize: "0.7rem", letterSpacing: "0.1em", color: "#666", textTransform: "uppercase" }}>
              Oxirgi Kundaliklar
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
            {diaries.length === 0 ? (
              <p style={{ fontSize: "0.8rem", color: "#333", textAlign: "center", padding: "1.5rem 0" }}>
                Kundalik yo'q
              </p>
            ) : diaries.map(d => (
              <Link key={d.id} href={`/diary/${d.id}`} style={{ textDecoration: "none" }}>
                <div style={{
                  padding: "0.4rem 0",
                  borderBottom: "1px solid #1a1a1a",
                  cursor: "pointer",
                }}
                  className="hover:bg-[rgba(255,255,255,0.02)] transition-colors"
                >
                  <p style={{ fontSize: "0.78rem", fontWeight: 500, color: "#d0d0d0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {d.title}
                  </p>
                  <p style={{ fontSize: "0.65rem", color: "#444" }}>{formatDate(d.date)}</p>
                  {d.description && (
                    <p style={{ fontSize: "0.7rem", color: "#555", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginTop: "0.15rem" }}>
                      {d.description}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
          <Link href="/diary" style={{ textDecoration: "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.3rem", marginTop: "0.75rem", fontSize: "0.7rem", color: "#444", letterSpacing: "0.08em" }}
              className="hover:text-[#aaa] transition-colors">
              BARCHASI <ArrowRight size={10} />
            </div>
          </Link>
        </div>
      </div>

      {/* ── Status Breakdown ── */}
      <div className="arch-card" style={{ padding: "1.25rem" }}>
        <p style={{ fontSize: "0.65rem", letterSpacing: "0.15em", color: "#444", textTransform: "uppercase", marginBottom: "1rem" }}>
          Loyihalar Holati
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", gap: "0.75rem" }}>
          {Object.entries(PROJECT_STATUSES).map(([key, val]) => {
            const count = projectStatusCounts[key] ?? 0
            return (
              <Link key={key} href={`/projects?status=${key}`} style={{ textDecoration: "none" }}>
                <div style={{
                  padding: "0.875rem 1rem",
                  background: "#0a0a0a",
                  border: "1px solid #1f1f1f",
                  textAlign: "center",
                  cursor: "pointer",
                  transition: "border-color 0.15s ease",
                }}
                  className="hover:border-[#333] transition-colors"
                >
                  <p style={{ fontSize: "1.5rem", fontWeight: 700, color: "#f0f0f0", lineHeight: 1, marginBottom: "0.375rem" }}>
                    {count}
                  </p>
                  <p style={{ fontSize: "0.6rem", color: "#555", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                    {val.label}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
