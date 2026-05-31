"use client"
import Link from "next/link"
import { ArrowRight, FolderKanban, Users, CheckSquare, TrendingUp, Clock, BookOpen } from "lucide-react"
import { cn, formatDate, PROJECT_STATUSES } from "@/lib/utils"

/* ─────────────────────────────────────────────
   Horizontal Frieze SVG — decorative band
───────────────────────────────────────────── */
function HeroFrieze() {
  return (
    <svg viewBox="0 0 800 28" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: 28 }}>
      {/* Gold cornice line */}
      <line x1="0" y1="12" x2="800" y2="12" stroke="#C8A96E" strokeWidth="0.8" opacity="0.6"/>
      <line x1="0" y1="16" x2="800" y2="16" stroke="#E8E4DC" strokeWidth="0.5"/>
      {/* Triglyphs */}
      {[0, 80, 160, 240, 320, 400, 480, 560, 640, 720].map((x, i) => (
        <g key={i}>
          <rect x={x + 36} y="8" width="8" height="8" fill="#C8A96E" opacity="0.3"/>
          <line x1={x + 39} y1="8" x2={x + 39} y2="16" stroke="#C8A96E" strokeWidth="0.5" opacity="0.25"/>
          <line x1={x + 42} y1="8" x2={x + 42} y2="16" stroke="#C8A96E" strokeWidth="0.5" opacity="0.25"/>
        </g>
      ))}
      <line x1="0" y1="20" x2="800" y2="20" stroke="#E8E4DC" strokeWidth="0.3"/>
    </svg>
  )
}

/* ─────────────────────────────────────────────
   Column Silhouettes (ghost, right side of hero)
───────────────────────────────────────────── */
function ColumnSilhouettes() {
  return (
    <svg viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: 200, height: 280, opacity: 0.06, flexShrink: 0 }}>
      {[30, 100, 160].map((x, i) => (
        <g key={i}>
          {/* Capital */}
          <rect x={x - 16} y={10} width={32} height={6} fill="#1A1A18"/>
          <path d={`M${x - 10} 16 Q${x} 20 ${x + 10} 16`} stroke="#1A1A18" strokeWidth="1" fill="#1A1A18"/>
          {/* Shaft */}
          <rect x={x - 10} y={20} width={20} height={220} fill="#1A1A18"/>
          {/* Base */}
          <rect x={x - 12} y={240} width={24} height={5} fill="#1A1A18"/>
          <rect x={x - 16} y={245} width={32} height={8} fill="#1A1A18"/>
        </g>
      ))}
      {/* Entablature */}
      <rect x="0" y="0" width="200" height="12" fill="#1A1A18"/>
      {/* Stylobate */}
      <rect x="0" y="253" width="200" height="8" fill="#1A1A18"/>
      <rect x="0" y="261" width="200" height="6" fill="#1A1A18"/>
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
  clients:  Users,
  tasks:    CheckSquare,
  finance:  TrendingUp,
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
        background: "#FFFFFF",
        border: "1px solid #E8E4DC",
        borderTop: "3px solid #C8A96E",
        padding: "2rem 2rem 0",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: "2rem",
        position: "relative",
        overflow: "hidden",
        minHeight: 180,
      }}>
        {/* Subtle dot grid overlay */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(44,44,42,0.04) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          pointerEvents: "none",
        }}/>

        {/* Text */}
        <div style={{ position: "relative", zIndex: 1, paddingBottom: "1.5rem" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.2em", color: "#9B978F", textTransform: "uppercase", marginBottom: "0.5rem" }}>
            — BOSH SAHIFA
          </p>
          <h2 style={{
            fontSize: "clamp(1.3rem, 2.5vw, 2rem)",
            fontWeight: 600,
            color: "#1A1A18",
            letterSpacing: "0.01em",
            margin: 0,
            fontFamily: "'Playfair Display', Georgia, serif",
          }}>
            Xayrli kun, {userName}
          </h2>
          <p style={{ fontSize: "0.82rem", color: "#6B6760", marginTop: "0.5rem" }}>
            Loyihalaringiz jarayoni va kundalik vazifalar
          </p>

          {/* Stats pills */}
          <div style={{ display: "flex", gap: "0.625rem", marginTop: "1.25rem", flexWrap: "wrap" }}>
            {stats.slice(0, 3).map(s => (
              <div key={s.title} style={{
                padding: "0.3rem 0.875rem",
                background: "#F5F3EE",
                border: "1px solid #E8E4DC",
                fontSize: "0.72rem",
                color: "#6B6760",
                letterSpacing: "0.03em",
              }}>
                <span style={{ color: "#1A1A18", fontWeight: 600 }}>{s.value}</span>
                {" "}{s.title}
              </div>
            ))}
          </div>
        </div>

        {/* Column silhouettes */}
        <div style={{ position: "relative", zIndex: 1, flexShrink: 0, alignSelf: "flex-end" }}>
          <ColumnSilhouettes />
        </div>
      </div>

      {/* Frieze divider below hero */}
      <div style={{ marginTop: "-1.5rem" }}>
        <HeroFrieze />
      </div>

      {/* ── 4 Stat Cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }}>
        {stats.map(s => {
          const Icon = ICON_MAP[s.icon]
          return (
            <Link key={s.title} href={s.href} style={{ textDecoration: "none" }}>
              <div className="stat-neo" style={{ cursor: "pointer" }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                  <div>
                    <p style={{ fontSize: "0.65rem", letterSpacing: "0.1em", color: "#9B978F", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                      {s.title}
                    </p>
                    <p style={{
                      fontSize: typeof s.value === "string" && s.value.length > 6 ? "1.1rem" : "2rem",
                      fontWeight: 700,
                      color: "#1A1A18",
                      lineHeight: 1,
                      margin: "0 0 0.375rem 0",
                      fontFamily: "'Playfair Display', Georgia, serif",
                    }}>
                      {s.value}
                    </p>
                    <p style={{ fontSize: "0.7rem", color: "#9B978F" }}>{s.sub}</p>
                  </div>
                  <div style={{
                    width: 36, height: 36,
                    background: "#F5F3EE",
                    border: "1px solid #E8E4DC",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Icon size={15} color="#6B6760" />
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
        <div className="neo-card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
            <Clock size={14} color="#9B978F" />
            <span style={{ fontSize: "0.68rem", letterSpacing: "0.1em", color: "#9B978F", textTransform: "uppercase" }}>
              Bugungi Deadline
            </span>
            {todayTasks.length > 0 && (
              <span style={{
                marginLeft: "auto",
                fontSize: "0.62rem",
                padding: "0.15rem 0.5rem",
                background: "#1A1A18",
                color: "#FFFFFF",
                letterSpacing: "0.05em",
              }}>
                {todayTasks.length}
              </span>
            )}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
            {todayTasks.length === 0 ? (
              <p style={{ fontSize: "0.8rem", color: "#9B978F", textAlign: "center", padding: "1.5rem 0" }}>
                Bugun deadline yo&apos;q
              </p>
            ) : todayTasks.map(t => (
              <div key={t.id} className="task-neo" style={{
                borderLeftColor: t.priority === "HIGH" ? "#1A1A18" : t.priority === "MEDIUM" ? "#C8A96E" : "#D4CFC5",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                  <div style={{
                    width: 6, height: 6,
                    background: t.priority === "HIGH" ? "#1A1A18" : t.priority === "MEDIUM" ? "#C8A96E" : "#D4CFC5",
                    flexShrink: 0,
                  }}/>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontSize: "0.78rem", fontWeight: 500, color: "#1A1A18", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {t.title}
                    </p>
                    <p style={{ fontSize: "0.65rem", color: "#9B978F" }}>
                      {t.status === "DONE" ? "Bajarildi" : t.status === "IN_PROGRESS" ? "Jarayonda" : "Kutilmoqda"}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Link href="/tasks" style={{ textDecoration: "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.3rem", marginTop: "0.875rem", fontSize: "0.68rem", color: "#9B978F", letterSpacing: "0.1em", textTransform: "uppercase" }}
              className="hover:text-[#1A1A18] transition-colors cursor-pointer">
              BARCHASI <ArrowRight size={10} />
            </div>
          </Link>
        </div>

        {/* Active Projects */}
        <div className="neo-card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
            <FolderKanban size={14} color="#9B978F" />
            <span style={{ fontSize: "0.68rem", letterSpacing: "0.1em", color: "#9B978F", textTransform: "uppercase" }}>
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
                    borderBottom: "1px solid #F5F3EE",
                    cursor: "pointer",
                  }}
                    className="hover:bg-[#FAFAF8] transition-colors rounded px-1"
                  >
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <p style={{ fontSize: "0.78rem", fontWeight: 500, color: "#1A1A18", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {p.name}
                      </p>
                      {p.deadline && (
                        <p style={{ fontSize: "0.65rem", color: overdue ? "#6B6760" : "#9B978F" }}>
                          {overdue ? "Muddati o'tgan · " : ""}{formatDate(p.deadline)}
                        </p>
                      )}
                    </div>
                    <span style={{
                      fontSize: "0.6rem",
                      padding: "0.15rem 0.5rem",
                      background: "#F5F3EE",
                      border: "1px solid #E8E4DC",
                      color: "#6B6760",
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
              <p style={{ fontSize: "0.8rem", color: "#9B978F", textAlign: "center", padding: "1.5rem 0" }}>
                Faol loyiha yo&apos;q
              </p>
            )}
          </div>
          <Link href="/projects" style={{ textDecoration: "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.3rem", marginTop: "0.875rem", fontSize: "0.68rem", color: "#9B978F", letterSpacing: "0.1em", textTransform: "uppercase" }}
              className="hover:text-[#1A1A18] transition-colors cursor-pointer">
              BARCHASI <ArrowRight size={10} />
            </div>
          </Link>
        </div>

        {/* Diary */}
        <div className="neo-card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
            <BookOpen size={14} color="#9B978F" />
            <span style={{ fontSize: "0.68rem", letterSpacing: "0.1em", color: "#9B978F", textTransform: "uppercase" }}>
              Oxirgi Kundaliklar
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
            {diaries.length === 0 ? (
              <p style={{ fontSize: "0.8rem", color: "#9B978F", textAlign: "center", padding: "1.5rem 0" }}>
                Kundalik yo&apos;q
              </p>
            ) : diaries.map(d => (
              <Link key={d.id} href={`/diary/${d.id}`} style={{ textDecoration: "none" }}>
                <div style={{
                  padding: "0.4rem 0",
                  borderBottom: "1px solid #F5F3EE",
                  cursor: "pointer",
                }}
                  className="hover:bg-[#FAFAF8] transition-colors rounded px-1"
                >
                  <p style={{ fontSize: "0.78rem", fontWeight: 500, color: "#1A1A18", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {d.title}
                  </p>
                  <p style={{ fontSize: "0.65rem", color: "#9B978F" }}>{formatDate(d.date)}</p>
                  {d.description && (
                    <p style={{ fontSize: "0.7rem", color: "#6B6760", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginTop: "0.1rem" }}>
                      {d.description}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
          <Link href="/diary" style={{ textDecoration: "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.3rem", marginTop: "0.875rem", fontSize: "0.68rem", color: "#9B978F", letterSpacing: "0.1em", textTransform: "uppercase" }}
              className="hover:text-[#1A1A18] transition-colors cursor-pointer">
              BARCHASI <ArrowRight size={10} />
            </div>
          </Link>
        </div>
      </div>

      {/* ── Status Breakdown ── */}
      <div className="neo-card" style={{ padding: "1.25rem" }}>
        {/* Architectural section header */}
        <div style={{ marginBottom: "1rem" }}>
          <p style={{ fontSize: "0.65rem", letterSpacing: "0.15em", color: "#9B978F", textTransform: "uppercase" }}>
            Loyihalar Holati
          </p>
          <div style={{ marginTop: "0.5rem" }}>
            <HeroFrieze />
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", gap: "0.75rem" }}>
          {Object.entries(PROJECT_STATUSES).map(([key, val]) => {
            const count = projectStatusCounts[key] ?? 0
            return (
              <Link key={key} href={`/projects?status=${key}`} style={{ textDecoration: "none" }}>
                <div style={{
                  padding: "0.875rem 1rem",
                  background: "#FAFAF8",
                  border: "1px solid #E8E4DC",
                  textAlign: "center",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  transform: "translateZ(0)",
                }}
                  className="hover:border-[#C8A96E] hover:bg-white hover:shadow-sm transition-all"
                >
                  <p style={{
                    fontSize: "1.6rem",
                    fontWeight: 700,
                    color: "#1A1A18",
                    lineHeight: 1,
                    marginBottom: "0.375rem",
                    fontFamily: "'Playfair Display', Georgia, serif",
                  }}>
                    {count}
                  </p>
                  <p style={{ fontSize: "0.6rem", color: "#9B978F", letterSpacing: "0.07em", textTransform: "uppercase" }}>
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
