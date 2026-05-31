import { redirect } from "next/navigation"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions)
  if (!session) redirect("/login")

  return (
    <div
      className="bg-arch-grid"
      style={{ display: "flex", minHeight: "100vh", background: "#0a0a0a" }}
    >
      <Sidebar />
      <div
        style={{
          flex: 1,
          marginLeft: 240,
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          transition: "margin-left 0.25s ease",
        }}
      >
        <Header />
        <main
          style={{
            flex: 1,
            padding: "1.5rem",
            overflowAuto: "auto" as any,
          }}
          className="overflow-auto"
        >
          {children}
        </main>
      </div>
    </div>
  )
}
