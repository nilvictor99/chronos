"use client"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, RefreshCw, Sun, Moon, Sunrise, Dumbbell, BookOpen, Briefcase, Coffee, Target } from "lucide-react"

const DAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"]
const HOURS = Array.from({ length: 14 }, (_, i) => `${String(i + 7).padStart(2, "0")}:00`)

const ACTIVITY_ICONS: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  exercise: Dumbbell,
  skill_learning: BookOpen,
  work: Briefcase,
  rest: Coffee,
  goal: Target,
  task: BookOpen,
  study: BookOpen,
}

const initialBlocks = [
  { id: 1, day: 0, start: "07:00", end: "08:00", type: "exercise", title: "Ejercicio", color: "#22c55e" },
  { id: 2, day: 0, start: "08:00", end: "10:00", type: "skill_learning", title: "Estudio", color: "#3b82f6" },
  { id: 3, day: 0, start: "10:00", end: "12:00", type: "work", title: "Trabajo profundo", color: "#8b5cf6" },
  { id: 4, day: 0, start: "12:00", end: "13:00", type: "rest", title: "Descanso", color: "#f59e0b" },
  { id: 5, day: 0, start: "15:00", end: "16:00", type: "goal", title: "Meta personal", color: "#ec4899" },
]

export default function SchedulePage() {
  const [blocks, setBlocks] = useState(initialBlocks)
  const [view, setView] = useState<"weekly" | "daily">("weekly")
  const [selectedDay, setSelectedDay] = useState(0)

  const getBlocksForDay = (dayIndex: number) =>
    blocks.filter(b => b.day === dayIndex).sort((a, b) => a.start.localeCompare(b.start))

  const generateSchedule = () => {
    const newBlocks: typeof blocks = []
    for (let day = 0; day < 5; day++) {
      newBlocks.push({ id: day * 10 + 1, day, start: "07:00", end: "08:00", type: "exercise", title: "Ejercicio", color: "#22c55e" })
      newBlocks.push({ id: day * 10 + 2, day, start: "08:00", end: "10:00", type: "skill_learning", title: "Estudio", color: "#3b82f6" })
      newBlocks.push({ id: day * 10 + 3, day, start: "10:00", end: "12:00", type: "work", title: "Trabajo", color: "#8b5cf6" })
      newBlocks.push({ id: day * 10 + 4, day, start: "12:00", end: "13:00", type: "rest", title: "Descanso", color: "#f59e0b" })
      newBlocks.push({ id: day * 10 + 5, day, start: "15:00", end: "17:00", type: "goal", title: "Meta", color: "#ec4899" })
    }
    setBlocks(newBlocks)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Horario</h1>
          <p className="text-muted-foreground mt-1">Tu plan semanal automático</p>
        </div>
        <div className="flex gap-2">
          <Button variant={view === "weekly" ? "default" : "outline"} size="sm" onClick={() => setView("weekly")}>Semanal</Button>
          <Button variant={view === "daily" ? "default" : "outline"} size="sm" onClick={() => setView("daily")}>Diario</Button>
          <Button variant="outline" size="sm" className="gap-2" onClick={generateSchedule}>
            <RefreshCw className="h-4 w-4" /> Regenerar
          </Button>
        </div>
      </div>

      {view === "weekly" && (
        <Card>
          <CardContent className="p-0 overflow-x-auto">
            <div className="min-w-[800px]">
              <div className="grid grid-cols-[60px_repeat(5,1fr)] border-b">
                <div className="p-2 border-r" />
                {DAYS.map((day, i) => (
                  <div key={day} className={`p-2 text-center font-medium text-sm border-r ${selectedDay === i ? "bg-primary/10" : ""}`}
                    onClick={() => { setView("daily"); setSelectedDay(i) }}>
                    {day}
                  </div>
                ))}
              </div>
              {HOURS.map(hour => (
                <div key={hour} className="grid grid-cols-[60px_repeat(5,1fr)] border-b">
                  <div className="p-1 text-xs text-muted-foreground text-right pr-2 border-r">{hour}</div>
                  {[0, 1, 2, 3, 4].map(day => {
                    const block = getBlocksForDay(day).find(b => b.start <= hour && b.end > hour)
                    if (!block) return <div key={day} className="border-r p-1 min-h-[32px]" />
                    const isFirst = block.start === hour
                    return (
                      <div key={day} className="border-r p-1 min-h-[32px] relative">
                        {isFirst && (
                          <div
                            className="absolute inset-1 rounded px-1 py-0.5 text-xs text-white font-medium flex items-center gap-1 cursor-pointer hover:opacity-80 transition-opacity"
                            style={{ background: block.color }}
                          >
                            {block.title}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {view === "daily" && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">{DAYS[selectedDay]}</h2>
          {getBlocksForDay(selectedDay).map(block => {
            const Icon = ACTIVITY_ICONS[block.type] || Clock
            return (
              <Card key={block.id} className="border-l-4" style={{ borderLeftColor: block.color }}>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${block.color}20` }}>
                    <Icon className="h-5 w-5" style={{ color: block.color }} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{block.title}</p>
                    <p className="text-sm text-muted-foreground">{block.start} - {block.end}</p>
                  </div>
                  <Badge variant="outline">{block.type.replace("_", " ")}</Badge>
                </CardContent>
              </Card>
            )
          })}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Sunrise className="h-4 w-4 text-yellow-500" /> Mañana (07-12)</span>
                <span className="flex items-center gap-1"><Sun className="h-4 w-4 text-orange-500" /> Tarde (12-18)</span>
                <span className="flex items-center gap-1"><Moon className="h-4 w-4 text-blue-400" /> Noche (18-22)</span>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
