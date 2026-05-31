"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut, useSession } from "next-auth/react"
import {
  LayoutDashboard, FolderKanban, BookOpen,
  Users, CheckSquare, FileText, DollarSign,
  Search, ChevronLeft, Menu, LogOut,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

const NAV = [
  { href: "/dashboard",  icon: LayoutDashboard, label: "Dashboard" },
  { href: "/projects",   icon: FolderKanban,    label: "Loyihalar" },
  { href: "/diary",      icon: BookOpen,         label: "Kundalik" },
  { href: "/clients",    icon: Users,            label: "Mijozlar" },
  { href: "/tasks",      icon: CheckSquare,      label: "Vazifalar" },
  { href: "/documents",  icon: FileText,         label: "Hujjatlar" },
  { href: "/finance",    icon: DollarSign,       label: "Moliya" },
  { href: "/search",     icon: Search,           label: "Qidiruv" },
]

/* ── Doric Column SVG Logo ── */
function DoricColumnLogo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Abacus (top slab) */}
      <rect x="2" y="2" width="32" height="4" stroke="#1A1A18" strokeWidth="1" fill="none"/>
      {/* Echinus (curved capital) */}
      <path d="M6 6 Q18 10 30 6" stroke="#1A1A18" strokeWidth="0.8" fill="none"/>
      {/* Shaft */}
      <rect x="8" y="10" width="20" height="26" stroke="#1A1A18" strokeWidth="0.8" fill="none"/>
      {/* Fluting lines */}
      <line x1="11" y1="10" x2="11" y2="36" stroke="#1A1A18" strokeWidth="0.4" opacity="0.4"/>
      <line x1="14" y1="10" x2="14" y2="36" stroke="#1A1A18" strokeWidth="0.4" opacity="0.4"/>
      <line x1="17" y1="10" x2="17" y2="36" stroke="#1A1A18" strokeWidth="0.4" opacity="0.4"/>
      <line x1="20" y1="10" x2="20" y2="36" stroke="#1A1A18" strokeWidth="0.4" opacity="0.4"/>
      <line x1="23" y1="10" x2="23" y2="36" stroke="#1A1A18" strokeWidth="0.4" opacity="0.4"/>
      <line x1="26" y1="10" x2="26" y2="36" stroke="#1A1A18" strokeWidth="0.4" opacity="0.4"/>
      {/* Base torus */}
      <rect x="6" y="36" width="24" height="3" stroke="#1A1A18" strokeWidth="0.8" fill="none"/>
      {/* Plinth */}
      <rect x="3" y="39" width="30" height="4" stroke="#1A1A18" strokeWidth="1" fill="none"/>
      {/* Gold accent line on shaft */}
      <line x1="8" y1="18" x2="28" y2="18" stroke="#C8A96E" strokeWidth="0.6" opacity="0.6"/>
    </svg>
  )
}

/* ── Greek Key Border SVG ── */
function GreekKeyBorder() {
  return (
    <svg viewBox="0 0 240 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: 16 }}>
      <line x1="0" y1="8" x2="240" y2="8" stroke="#E8E4DC" strokeWidth="0.5"/>
      {/* Greek key fragments */}
      {[0, 30, 60, 90, 120, 150, 180, 210].map((x, i) => (
        <g key={i}>
          <rect x={x + 10} y="4" width="8" height="8" stroke="#C8A96E" strokeWidth="0.6" fill="none" opacity="0.4"/>
          <line x1={x + 12} y1="4" x2={x + 12} y2="8" stroke="#C8A96E" strokeWidth="0.4" opacity="0.3"/>
          <line x1={x + 14} y1="8" x2={x + 14} y2="12" stroke="#C8A96E" strokeWidth="0.4" opacity="0.3"/>
        </g>
      ))}
    </svg>
  )
}

export function Sidebar() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const [collapsed, setCollapsed] = useState(false)

  const initials = (session?.user?.name ?? "SM")
    .split(" ")
    .map(w => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  return (
    <aside
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        height: "100%",
        background: "#FAFAF8",
        borderRight: "1px solid #E8E4DC",
        display: "flex",
        flexDirection: "column",
        zIndex: 40,
        width: collapsed ? 64 : 248,
        transition: "width 0.25s ease",
        overflowX: "hidden",
      }}
    >
      {/* ── Logo section ── */}
      <div style={{
        display: "flex",
        alignItems: "center",
        padding: "1rem",
        borderBottom: "1px solid #E8E4DC",
        justifyContent: collapsed ? "center" : "space-between",
        gap: "0.75rem",
        minHeight: 64,
        background: "#FFFFFF",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", flexShrink: 0 }}>
          <DoricColumnLogo size={collapsed ? 28 : 36} />
          {!collapsed && (
            <div style={{ lineHeight: 1.15 }}>
              <p style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: "#1A1A18",
                textTransform: "uppercase",
                fontFamily: "'Playfair Display', Georgia, serif",
              }}>ARXITEKTOR</p>
              <p style={{
                fontSize: "0.58rem",
                fontWeight: 400,
                letterSpacing: "0.16em",
                color: "#C8A96E",
                textTransform: "uppercase",
              }}>KUNDALIGI</p>
            </div>
          )}
        </div>
        {!collapsed && (
          <button
            onClick={() => setCollapsed(true)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#9B978F",
              display: "flex",
              alignItems: "center",
              padding: "4px",
            }}
            className="hover:text-[#1A1A18] transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
        )}
      </div>

      {/* ── Expand button when collapsed ── */}
      {collapsed && (
        <button
          onClick={() => setCollapsed(false)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#9B978F",
            padding: "0.5rem",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            borderBottom: "1px solid #E8E4DC",
          }}
          className="hover:text-[#1A1A18] transition-colors"
        >
          <Menu size={14} />
        </button>
      )}

      {/* ── Navigation ── */}
      <nav style={{ flex: 1, padding: "0.625rem 0.5rem", overflowY: "auto", overflowX: "hidden" }}>
        {NAV.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(href + "/"))
          return (
            <Link key={href} href={href} title={collapsed ? label : undefined}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  padding: collapsed ? "0.625rem" : "0.625rem 0.875rem",
                  marginBottom: "2px",
                  borderRadius: "1px",
                  background: active ? "#1A1A18" : "transparent",
                  cursor: "pointer",
                  justifyContent: collapsed ? "center" : "flex-start",
                  transition: "all 0.15s ease",
                }}
                className={cn(
                  "group transition-colors",
                  active
                    ? "text-white"
                    : "text-[#6B6760] hover:text-[#1A1A18] hover:bg-[#F0EDE6]"
                )}
              >
                <Icon size={15} style={{ flexShrink: 0 }} />
                {!collapsed && (
                  <span style={{
                    fontSize: "0.82rem",
                    fontWeight: active ? 500 : 400,
                    letterSpacing: "0.01em",
                    whiteSpace: "nowrap",
                  }}>
                    {label}
                  </span>
                )}
              </div>
            </Link>
          )
        })}
      </nav>

      {/* ── Greek key divider ── */}
      {!collapsed && (
        <div style={{ padding: "0 0.5rem" }}>
          <GreekKeyBorder />
        </div>
      )}

      {/* ── User section ── */}
      <div style={{ padding: "0.5rem", borderTop: "1px solid #E8E4DC", background: "#FFFFFF" }}>
        <Link href="/profile" title={collapsed ? "Profil" : undefined}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.625rem",
              padding: collapsed ? "0.5rem" : "0.5rem 0.75rem",
              background: pathname === "/profile" ? "#1A1A18" : "transparent",
              marginBottom: "2px",
              borderRadius: "1px",
              justifyContent: collapsed ? "center" : "flex-start",
              cursor: "pointer",
            }}
            className={cn(
              "transition-colors",
              pathname === "/profile"
                ? "text-white"
                : "text-[#6B6760] hover:bg-[#F0EDE6] hover:text-[#1A1A18]"
            )}
          >
            {/* Avatar initials */}
            <div style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: "#1A1A18",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}>
              <span style={{ fontSize: "0.65rem", fontWeight: 600, color: "#FFFFFF", letterSpacing: "0.05em" }}>{initials}</span>
            </div>
            {!collapsed && (
              <div style={{ minWidth: 0 }}>
                <p style={{
                  fontSize: "0.75rem",
                  fontWeight: 500,
                  color: pathname === "/profile" ? "#FFFFFF" : "#1A1A18",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}>
                  {session?.user?.name ?? "Sarvarbek Mamatov"}
                </p>
                <p style={{
                  fontSize: "0.62rem",
                  color: pathname === "/profile" ? "rgba(255,255,255,0.6)" : "#9B978F",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}>
                  {session?.user?.email ?? "arxitektor"}
                </p>
              </div>
            )}
          </div>
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          title={collapsed ? "Chiqish" : undefined}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: "0.625rem",
            padding: collapsed ? "0.5rem" : "0.5rem 0.75rem",
            background: "none",
            border: "none",
            cursor: "pointer",
            justifyContent: collapsed ? "center" : "flex-start",
            borderRadius: "1px",
          }}
          className="text-[#9B978F] hover:text-[#1A1A18] hover:bg-[#F0EDE6] transition-colors"
        >
          <LogOut size={15} style={{ flexShrink: 0 }} />
          {!collapsed && (
            <span style={{ fontSize: "0.82rem", fontWeight: 400, whiteSpace: "nowrap" }}>Chiqish</span>
          )}
        </button>
      </div>
    </aside>
  )
}
