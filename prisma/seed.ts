import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  console.log("Seeding Chronos...")

  const skills = [
    { name: "Comunicación verbal", category: "social", minAge: 3, maxAge: 99, level: 1 },
    { name: "Trabajo en equipo", category: "social", minAge: 5, maxAge: 99, level: 1 },
    { name: "Liderazgo", category: "social", minAge: 14, maxAge: 99, level: 1 },
    { name: "Inteligencia emocional", category: "emocional", minAge: 8, maxAge: 99, level: 1 },
    { name: "Creatividad", category: "cognitiva", minAge: 3, maxAge: 99, level: 1 },
    { name: "Pensamiento crítico", category: "cognitiva", minAge: 10, maxAge: 99, level: 1 },
    { name: "Resolución de problemas", category: "cognitiva", minAge: 5, maxAge: 99, level: 1 },
    { name: "Programación", category: "tecnológica", minAge: 12, maxAge: 99, level: 1 },
    { name: "Análisis de datos", category: "analítica", minAge: 14, maxAge: 99, level: 1 },
    { name: "Gestión del tiempo", category: "organizativa", minAge: 10, maxAge: 99, level: 1 },
    { name: "Educación financiera", category: "organizativa", minAge: 15, maxAge: 99, level: 1 },
    { name: "Escritura", category: "social", minAge: 8, maxAge: 99, level: 1 },
  ]

  for (const skill of skills) {
    await prisma.skill.upsert({
      where: { id: skill.name.toLowerCase().replace(/\s+/g, "-") },
      update: {},
      create: { id: skill.name.toLowerCase().replace(/\s+/g, "-"), ...skill },
    })
  }

  const questionnaire = await prisma.questionnaire.upsert({
    where: { id: "q-weekly" },
    update: {},
    create: {
      id: "q-weekly",
      name: "Evaluación Semanal",
      description: "Cuestionario semanal para evaluar tu progreso",
      frequency: "weekly",
    },
  })

  const questions = [
    { order: 1, text: "¿Cómo calificas tu energía esta semana?", type: "multiple_choice", options: JSON.stringify(["Muy baja", "Baja", "Normal", "Buena", "Excelente"]), skillCategory: "health", skillName: "energy" },
    { order: 2, text: "¿Cuántas horas dormiste en promedio?", type: "number", skillCategory: "health", skillName: "sleep" },
    { order: 3, text: "¿Practicaste ejercicio?", type: "boolean", skillCategory: "health", skillName: "exercise" },
    { order: 4, text: "¿Qué habilidad nueva aprendiste?", type: "text", skillCategory: "skill", skillName: "new_skill" },
    { order: 5, text: "Horas de estudio esta semana", type: "number", skillCategory: "education", skillName: "study_hours" },
    { order: 6, text: "¿Completaste tus metas?", type: "multiple_choice", options: JSON.stringify(["Ninguna", "Algunas", "La mayoría", "Todas"]), skillCategory: "personal", skillName: "goals" },
    { order: 7, text: "¿Qué habilidad te gustaría desarrollar?", type: "text", skillCategory: "skill", skillName: "desired" },
    { order: 8, text: "Productividad semanal", type: "scale", options: JSON.stringify([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]), skillCategory: "work", skillName: "productivity" },
  ]

  for (const q of questions) {
    await prisma.questionnaireQuestion.upsert({
      where: { id: `q-weekly-${q.order}` },
      update: {},
      create: { id: `q-weekly-${q.order}`, questionnaireId: questionnaire.id, ...q },
    })
  }

  console.log("Seed completado!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
