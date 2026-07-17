import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  const userId = session.user.id
  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) return NextResponse.json({ error: "Usuario no encontrado" }, { status: 404 })

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const dayOfWeek = today.getDay()

  // Get today's schedule
  const scheduleBlocks = await prisma.scheduleBlock.findMany({
    where: { userId, dayOfWeek },
    orderBy: { startTime: "asc" },
  })

  // Get pending activities
  const pendingActivities = await prisma.activity.findMany({
    where: { userId, status: { in: ["pending", "in_progress"] }, dueDate: { gte: today } },
    orderBy: { priority: "asc" },
    take: 10,
  })

  // Get skills in progress
  const skills = await prisma.userSkill.findMany({
    where: { userId, status: { not: "pending" } },
    include: { skill: true },
    orderBy: { updatedAt: "desc" },
    take: 5,
  })

  // Get goals
  const goals = await prisma.goal.findMany({
    where: { userId },
    orderBy: { priority: "asc" },
  })

  // Get weekly activity (last 7 days)
  const lastWeek = new Date(today)
  lastWeek.setDate(lastWeek.getDate() - 7)
  const dailyLogs = await prisma.dailyLog.findMany({
    where: { userId, date: { gte: lastWeek } },
    orderBy: { date: "asc" },
  })

  // Get today's log
  const todayLog = await prisma.dailyLog.findUnique({
    where: { userId_date: { userId, date: today } },
  })

  const progress = {
    completed: todayLog?.blocksCompleted || 0,
    total: todayLog?.blocksTotal || scheduleBlocks.length,
  }

  return NextResponse.json({
    user,
    todayProgress: progress,
    scheduleBlocks,
    pendingActivities,
    skills,
    goals,
    dailyLogs,
    todayLog,
  })
}
