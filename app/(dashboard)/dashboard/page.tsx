import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { formatCurrency, PROJECT_STATUSES } from "@/lib/utils"
import { DashboardClient } from "./dashboard-client"

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  const userId = (session?.user as any)?.id

  const today = new Date()
  const todayStart = new Date(today)
  todayStart.setHours(0, 0, 0, 0)
  const todayEnd = new Date(today)
  todayEnd.setHours(23, 59, 59, 999)

  const [projects, clients, tasks, todayTasks, diaries, incomes] = await Promise.all([
    prisma.project.findMany({ where: { userId } }),
    prisma.client.findMany({ where: { userId } }),
    prisma.task.findMany({ where: { userId } }),
    prisma.task.findMany({
      where: { userId, deadline: { gte: todayStart, lte: todayEnd } },
      take: 6,
      orderBy: { priority: "desc" },
    }),
    prisma.diary.findMany({
      where: { userId },
      orderBy: { date: "desc" },
      take: 5,
    }),
    prisma.income.findMany({
      where: { userId },
      orderBy: { date: "desc" },
      take: 10,
    }),
  ])

  const activeProjects    = projects.filter(p => p.status !== "COMPLETED").length
  const completedProjects = projects.filter(p => p.status === "COMPLETED").length
  const pendingTasks      = tasks.filter(t => t.status !== "DONE").length
  const totalIncome       = incomes.reduce((s, i) => s + i.amount, 0)

  // Build status counts
  const projectStatusCounts: Record<string, number> = {}
  for (const key of Object.keys(PROJECT_STATUSES)) {
    projectStatusCounts[key] = projects.filter(p => p.status === key).length
  }

  const stats = [
    {
      title: "Faol Loyihalar",
      value: activeProjects,
      sub: `${completedProjects} tugallangan`,
      icon: "projects" as const,
      href: "/projects",
    },
    {
      title: "Mijozlar",
      value: clients.length,
      sub: "Jami mijozlar",
      icon: "clients" as const,
      href: "/clients",
    },
    {
      title: "Bajarilmagan",
      value: pendingTasks,
      sub: "Vazifa qoldi",
      icon: "tasks" as const,
      href: "/tasks",
    },
    {
      title: "Jami Daromad",
      value: formatCurrency(totalIncome),
      sub: "Oxirgi to'lovlar",
      icon: "finance" as const,
      href: "/finance",
    },
  ]

  // Serialize dates for client
  const serializedTodayTasks = todayTasks.map(t => ({
    id: t.id,
    title: t.title,
    status: t.status,
    priority: t.priority,
  }))

  const serializedProjects = projects.map(p => ({
    id: p.id,
    name: p.name,
    status: p.status,
    deadline: p.deadline,
  }))

  const serializedDiaries = diaries.map(d => ({
    id: d.id,
    title: d.title,
    date: d.date,
    description: d.description,
  }))

  return (
    <DashboardClient
      userName={session?.user?.name?.split(" ")[0] ?? "Foydalanuvchi"}
      stats={stats}
      todayTasks={serializedTodayTasks}
      projects={serializedProjects}
      diaries={serializedDiaries}
      projectStatusCounts={projectStatusCounts}
    />
  )
}
