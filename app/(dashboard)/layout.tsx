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
      className="bg-neo-lines"
      style={{ display: "flex", minHeight: "100vh", background: "#F5F3EE" }}
    >
      <Sidebar />
      <div
        style={{
          flex: 1,
          marginLeft: 248,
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
          }}
          className="overflow-auto"
        >
          {children}
        </main>
      </div>
    </div>
  )
}
