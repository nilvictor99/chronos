"use client"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Plus, CheckCircle, Circle, ChevronRight, X } from "lucide-react"

export default function GoalsPage() {
  const [goals, setGoals] = useState([
    { id: 1, title: "Aprender React a fondo", category: "skill", status: "in_progress", progress: 60, priority: 1, milestones: ["Fundamentos", "Hooks", "Estado global", "Proyecto final"] },
    { id: 2, title: "Correr 5k", category: "health", status: "in_progress", progress: 40, priority: 1, milestones: ["Correr 1k", "Correr 2k", "Correr 3k", "Correr 5k"] },
    { id: 3, title: "Leer 12 libros al año", category: "personal", status: "pending", progress: 25, priority: 2, milestones: ["Q1: 3 libros", "Q2: 6 libros", "Q3: 9 libros", "Q4: 12 libros"] },
    { id: 4, title: "Mejorar inglés", category: "skill", status: "completed", progress: 100, priority: 1, milestones: ["Básico", "Intermedio", "Avanzado", "Fluido"] },
  ])
  const [showNew, setShowNew] = useState(false)
  const [newGoal, setNewGoal] = useState({ title: "", category: "personal" })
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const categoryColors: Record<string, string> = {
    health: "bg-green-500/20 text-green-500 border-green-500/30",
    skill: "bg-blue-500/20 text-blue-500 border-blue-500/30",
    work: "bg-purple-500/20 text-purple-500 border-purple-500/30",
    personal: "bg-pink-500/20 text-pink-500 border-pink-500/30",
  }

  const addGoal = () => {
    setGoals(prev => [...prev, {
      id: Date.now(), ...newGoal, status: "pending", progress: 0, priority: prev.length + 1, milestones: [],
    }])
    setNewGoal({ title: "", category: "personal" })
    setShowNew(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Metas</h1>
          <p className="text-muted-foreground mt-1">Define y sigue tus objetivos</p>
        </div>
        <Button onClick={() => setShowNew(true)} className="gap-2">
          <Plus className="h-4 w-4" /> Nueva meta
        </Button>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Totales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{goals.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">En progreso</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-500">{goals.filter(g => g.status === "in_progress").length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Completadas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">{goals.filter(g => g.status === "completed").length}</div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {goals.map(goal => (
          <Card key={goal.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  {goal.status === "completed" ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground" />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className={`font-medium ${goal.status === "completed" ? "line-through text-muted-foreground" : ""}`}>
                        {goal.title}
                      </p>
                      <Badge className={categoryColors[goal.category]} variant="outline">
                        {goal.category}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-2">
                      <Progress value={goal.progress} className="w-40 h-2" />
                      <span className="text-sm text-muted-foreground">{goal.progress}%</span>
                      {goal.milestones.length > 0 && (
                        <span className="text-xs text-muted-foreground">
                          {goal.milestones.filter((_, i) => goal.progress >= ((i + 1) / goal.milestones.length) * 100).length}/{goal.milestones.length} hitos
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setExpandedId(expandedId === goal.id ? null : goal.id)}>
                  <ChevronRight className={`h-4 w-4 transition-transform ${expandedId === goal.id ? "rotate-90" : ""}`} />
                </Button>
              </div>
              {expandedId === goal.id && goal.milestones.length > 0 && (
                <div className="mt-4 pl-8 space-y-2">
                  {goal.milestones.map((m, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <div className={`w-2 h-2 rounded-full ${goal.progress >= ((i + 1) / goal.milestones.length) * 100 ? "bg-green-500" : "bg-muted"}`} />
                      <span className={goal.progress >= ((i + 1) / goal.milestones.length) * 100 ? "text-muted-foreground line-through" : ""}>{m}</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {showNew && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowNew(false)}>
          <Card className="w-full max-w-md mx-4" onClick={e => e.stopPropagation()}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Nueva meta</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setShowNew(false)}><X className="h-4 w-4" /></Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Título</Label>
                <Input value={newGoal.title} onChange={e => setNewGoal({...newGoal, title: e.target.value})} placeholder="¿Qué quieres lograr?" />
              </div>
              <div className="space-y-2">
                <Label>Categoría</Label>
                <select className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                  value={newGoal.category} onChange={e => setNewGoal({...newGoal, category: e.target.value})}>
                  <option value="health">Salud</option>
                  <option value="skill">Habilidad</option>
                  <option value="work">Trabajo</option>
                  <option value="personal">Personal</option>
                </select>
              </div>
              <Button className="w-full" onClick={addGoal} disabled={!newGoal.title}>
                Crear meta
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
