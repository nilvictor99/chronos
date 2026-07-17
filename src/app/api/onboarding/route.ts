import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  const data = await req.json()
  const userId = session.user.id

  await prisma.user.update({
    where: { id: userId },
    data: {
      name: data.name,
      birthDate: data.birthDate ? new Date(data.birthDate) : null,
      height: data.height ? parseFloat(data.height) : null,
      weight: data.weight ? parseFloat(data.weight) : null,
      academicDegree: data.academicDegree || null,
      currentJob: data.currentJob || null,
      availableHoursPerDay: data.availableHoursPerDay || 8,
      wakeUpTime: data.wakeUpTime || "07:00",
      sleepTime: data.sleepTime || "23:00",
      energyPreference: data.energyPreference || "morning",
      onboardingComplete: true,
    },
  })

  // Create skills
  if (data.skills?.length > 0) {
    for (const skillName of data.skills) {
      const skill = await prisma.skill.findFirst({ where: { name: skillName } })
      if (skill) {
        await prisma.userSkill.create({
          data: { userId, skillId: skill.id, currentLevel: 1, targetLevel: 3, status: "learning" },
        })
      }
    }
  }

  // Create goals
  if (data.goals?.length > 0) {
    for (const goal of data.goals) {
      await prisma.goal.create({
        data: { userId, title: goal.title, category: goal.category || "personal", priority: 1, status: "in_progress" },
      })
    }
  }

  // Generate schedule blocks
  const wakeHour = parseInt(data.wakeUpTime?.split(":")[0] || "7")
  const sleepHour = parseInt(data.sleepTime?.split(":")[0] || "23")
  const availHours = data.availableHoursPerDay || 8

  const blocks = []
  for (let day = 1; day <= 5; day++) {
    let hour = wakeHour
    const types = [
      { type: "exercise", duration: 1, title: "Ejercicio", color: "#22c55e" },
      { type: "skill_learning", duration: Math.max(1, Math.floor(availHours * 0.3)), title: "Estudio", color: "#3b82f6" },
      { type: "work", duration: Math.max(1, Math.floor(availHours * 0.4)), title: "Trabajo", color: "#8b5cf6" },
      { type: "rest", duration: 1, title: "Descanso", color: "#f59e0b" },
      { type: "goal", duration: Math.max(1, availHours - Math.floor(availHours * 0.7) - 2), title: "Meta personal", color: "#ec4899" },
    ]
    for (const t of types) {
      if (hour + t.duration > sleepHour) break
      blocks.push({
        userId, dayOfWeek: day,
        startTime: `${String(hour).padStart(2, "0")}:00`,
        endTime: `${String(hour + t.duration).padStart(2, "0")}:00`,
        activityType: t.type, title: t.title, color: t.color, isRecurring: true,
      })
      hour += t.duration
    }
  }
  if (blocks.length > 0) {
    await prisma.scheduleBlock.createMany({ data: blocks })
  }

  return NextResponse.json({ success: true })
}
