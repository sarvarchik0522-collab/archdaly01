"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut, useSession } from "next-auth/react"
import {
  LayoutDashboard, FolderKanban, BookOpen,
  Users, CheckSquare, FileText, DollarSign,
  BarChart3, FileSignature, Search,
  ChevronLeft, Menu, LogOut, User,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

const NAV = [
  { href: "/dashboard",  icon: LayoutDashboard,  label: "Dashboard" },
  { href: "/projects",   icon: FolderKanban,     label: "Loyihalar" },
  { href: "/diary",      icon: BookOpen,          label: "Kundalik" },
  { href: "/clients",    icon: Users,             label: "Mijozlar" },
  { href: "/tasks",      icon: CheckSquare,       label: "Vazifalar" },
  { href: "/documents",  icon: FileText,          label: "Hujjatlar" },
  { href: "/finance",    icon: DollarSign,        label: "Moliya" },
  { href: "/search",     icon: Search,            label: "Qidiruv" },
]

/* ── Architectural arch SVG logo mark ── */
function ArchLogo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Foundation */}
      <line x1="2" y1="30" x2="30" y2="30" stroke="#ffffff" strokeWidth="1.5"/>
      {/* Columns */}
      <line x1="6"  y1="30" x2="6"  y2="16" stroke="#ffffff" strokeWidth="1"/>
      <line x1="26" y1="30" x2="26" y2="16" stroke="#ffffff" strokeWidth="1"/>
      {/* Arch */}
      <path d="M6 16 Q16 4 26 16" stroke="#ffffff" strokeWidth="1.5" fill="none"/>
      {/* Entablature */}
      <line x1="4"  y1="16" x2="28" y2="16" stroke="#ffffff" strokeWidth="1"/>
      <line x1="3"  y1="14" x2="29" y2="14" stroke="#555555" strokeWidth="0.5"/>
      {/* Center keystone mark */}
      <circle cx="16" cy="10" r="1.2" stroke="#888" strokeWidth="0.8" fill="none"/>
    </svg>
  )
}

export function Sidebar() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const [collapsed, setCollapsed] = useState(false)

  const initials = (session?.user?.name ?? "A")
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
        background: "#0a0a0a",
        borderRight: "1px solid #1f1f1f",
        display: "flex",
        flexDirection: "column",
        zIndex: 40,
        width: collapsed ? 64 : 240,
        transition: "width 0.25s ease",
        overflowX: "hidden",
      }}
    >
      {/* ── Logo ── */}
      <div style={{
        display: "flex",
        alignItems: "center",
        padding: "1rem",
        borderBottom: "1px solid #1f1f1f",
        justifyContent: collapsed ? "center" : "space-between",
        gap: "0.75rem",
        minHeight: 64,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", flexShrink: 0 }}>
          <ArchLogo size={collapsed ? 28 : 32} />
          {!collapsed && (
            <div style={{ lineHeight: 1.15 }}>
              <p style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.15em", color: "#ffffff", textTransform: "uppercase" }}>ARCH</p>
              <p style={{ fontSize: "0.6rem",  fontWeight: 400, letterSpacing: "0.12em", color: "#555555", textTransform: "uppercase" }}>DIARY</p>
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
              color: "#555",
              display: "flex",
              alignItems: "center",
              padding: "4px",
            }}
            className="hover:text-white transition-colors"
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
            color: "#555",
            padding: "0.5rem",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            borderBottom: "1px solid #1f1f1f",
          }}
          className="hover:text-white transition-colors"
        >
          <Menu size={14} />
        </button>
      )}

      {/* ── Navigation ── */}
      <nav style={{ flex: 1, padding: "0.5rem", overflowY: "auto", overflowX: "hidden" }}>
        {NAV.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(href + "/"))
          return (
            <Link key={href} href={href} title={collapsed ? label : undefined}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  padding: collapsed ? "0.625rem" : "0.625rem 0.75rem",
                  marginBottom: "1px",
                  borderLeft: active ? "2px solid #ffffff" : "2px solid transparent",
                  background: active ? "rgba(255,255,255,0.04)" : "transparent",
                  cursor: "pointer",
                  justifyContent: collapsed ? "center" : "flex-start",
                  transition: "all 0.15s ease",
                }}
                className={cn(
                  "group transition-colors",
                  active ? "text-white" : "text-[#555] hover:text-[#aaa] hover:bg-[rgba(255,255,255,0.03)]"
                )}
              >
                <Icon size={16} style={{ flexShrink: 0 }} />
                {!collapsed && (
                  <span style={{ fontSize: "0.8rem", fontWeight: active ? 500 : 400, letterSpacing: "0.01em", whiteSpace: "nowrap" }}>
                    {label}
                  </span>
                )}
              </div>
            </Link>
          )
        })}
      </nav>

      {/* ── User section ── */}
      <div style={{ padding: "0.5rem", borderTop: "1px solid #1f1f1f" }}>
        <Link href="/profile" title={collapsed ? "Profil" : undefined}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.625rem",
              padding: collapsed ? "0.5rem" : "0.5rem 0.75rem",
              borderLeft: pathname === "/profile" ? "2px solid #ffffff" : "2px solid transparent",
              background: pathname === "/profile" ? "rgba(255,255,255,0.04)" : "transparent",
              marginBottom: "1px",
              justifyContent: collapsed ? "center" : "flex-start",
              cursor: "pointer",
            }}
            className="hover:bg-[rgba(255,255,255,0.03)] transition-colors"
          >
            {/* Avatar initials */}
            <div style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: "#222",
              border: "1px solid #444",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}>
              <span style={{ fontSize: "0.65rem", fontWeight: 600, color: "#aaa", letterSpacing: "0.05em" }}>{initials}</span>
            </div>
            {!collapsed && (
              <div style={{ minWidth: 0 }}>
                <p style={{ fontSize: "0.75rem", fontWeight: 500, color: "#e0e0e0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {session?.user?.name ?? "Foydalanuvchi"}
                </p>
                <p style={{ fontSize: "0.65rem", color: "#555", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {session?.user?.email}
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
            borderLeft: "2px solid transparent",
          }}
          className="text-[#555] hover:text-[#aaa] hover:bg-[rgba(255,255,255,0.03)] transition-colors"
        >
          <LogOut size={16} style={{ flexShrink: 0 }} />
          {!collapsed && (
            <span style={{ fontSize: "0.8rem", fontWeight: 400, whiteSpace: "nowrap" }}>Chiqish</span>
          )}
        </button>
      </div>
    </aside>
  )
}
