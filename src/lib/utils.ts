import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getWeekStart(date: Date = new Date()): string {
  const day = date.getDay()
  const diff = date.getDate() - day + (day === 0 ? -6 : 1)
  const monday = new Date(date.setDate(diff))
  return monday.toISOString().split("T")[0]
}

export function formatDate(date: Date | string, locale = "es"): string {
  return new Date(date).toLocaleDateString(locale, {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  })
}

export function calculateAge(birthDate: Date): number {
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const m = today.getMonth() - birthDate.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--
  return age
}

export function calculateBMI(weight: number, height: number): number {
  return weight / ((height / 100) ** 2)
}

export const DAY_NAMES: Record<string, string[]> = {
  es: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
}

export const MONTH_NAMES: Record<string, string[]> = {
  es: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
}

export const CATEGORY_COLORS: Record<string, string> = {
  health: "#22c55e",
  education: "#3b82f6",
  work: "#8b5cf6",
  skill: "#06b6d4",
  personal: "#ec4899",
  learning: "#3b82f6",
  rest: "#f59e0b",
}

export const ACTIVITY_TYPES = {
  task: "Tarea",
  habit: "Hábito",
  session: "Sesión",
}

export const SKILL_LEVELS = [
  { value: 1, label: "Novato" },
  { value: 2, label: "Principiante" },
  { value: 3, label: "Intermedio" },
  { value: 4, label: "Avanzado" },
  { value: 5, label: "Experto" },
]
