"use client"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Plus, Search, CheckCircle, Clock, Play, X } from "lucide-react"

const TASK_CATEGORIES = ["Aprendizaje", "Salud", "Trabajo", "Personal", "Hábito"]

export default function ActivitiesPage() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Estudiar React 30 min", category: "Aprendizaje", status: "pending", priority: 1, duration: 30 },
    { id: 2, title: "Ejercicio matutino", category: "Salud", status: "in_progress", priority: 1, duration: 45 },
    { id: 3, title: "Leer 10 páginas", category: "Personal", status: "pending", priority: 2, duration: 20 },
    { id: 4, title: "Curso de TypeScript", category: "Aprendizaje", status: "completed", priority: 1, duration: 60 },
    { id: 5, title: "Meditar 10 min", category: "Hábito", status: "completed", priority: 2, duration: 10 },
  ])
  const [showNew, setShowNew] = useState(false)
  const [newTask, setNewTask] = useState({ title: "", category: "Personal", duration: 30 })
  const [filter, setFilter] = useState("all")

  const filteredTasks = tasks
    .filter(t => filter === "all" || t.status === filter)
    .sort((a, b) => a.priority - b.priority)

  const addTask = () => {
    setTasks(prev => [...prev, {
      id: Date.now(),
      ...newTask,
      status: "pending",
      priority: tasks.length + 1,
    }])
    setNewTask({ title: "", category: "Personal", duration: 30 })
    setShowNew(false)
  }

  const toggleStatus = (id: number) => {
    setTasks(prev => prev.map(t => {
      if (t.id !== id) return t
      const next = t.status === "pending" ? "in_progress" : t.status === "in_progress" ? "completed" : "pending"
      return { ...t, status: next }
    }))
  }

  const statusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="h-4 w-4 text-muted-foreground" />
      case "in_progress": return <Play className="h-4 w-4 text-yellow-500" />
      case "completed": return <CheckCircle className="h-4 w-4 text-green-500" />
      default: return null
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Actividades</h1>
          <p className="text-muted-foreground mt-1">Gestiona tus tareas y hábitos diarios</p>
        </div>
        <Button onClick={() => setShowNew(true)} className="gap-2">
          <Plus className="h-4 w-4" /> Nueva actividad
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Buscar actividades..." className="pl-10" />
        </div>
        <div className="flex gap-2">
          {["all", "pending", "in_progress", "completed"].map(f => (
            <Button key={f} variant={filter === f ? "default" : "outline"} size="sm" onClick={() => setFilter(f)}>
              {f === "all" ? "Todas" : f === "pending" ? "Pendientes" : f === "in_progress" ? "En curso" : "Completadas"}
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredTasks.map(task => (
          <Card key={task.id} className={`transition-all ${task.status === "completed" ? "opacity-60" : ""}`}>
            <CardContent className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => toggleStatus(task.id)} className="h-8 w-8">
                  {statusIcon(task.status)}
                </Button>
                <div>
                  <p className={`font-medium ${task.status === "completed" ? "line-through" : ""}`}>{task.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">{task.category}</Badge>
                    <span className="text-xs text-muted-foreground">{task.duration} min</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {task.status === "in_progress" && (
                  <div className="flex items-center gap-2">
                    <Progress value={50} className="w-20 h-1.5" />
                    <span className="text-xs text-muted-foreground">50%</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
        {filteredTasks.length === 0 && (
          <Card>
            <CardContent className="text-center py-8 text-muted-foreground">
              No hay actividades {filter !== "all" ? `con estado "${filter}"` : ""}
            </CardContent>
          </Card>
        )}
      </div>

      {showNew && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowNew(false)}>
          <Card className="w-full max-w-md mx-4" onClick={e => e.stopPropagation()}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Nueva actividad</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setShowNew(false)}><X className="h-4 w-4" /></Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Título</Label>
                <Input value={newTask.title} onChange={e => setNewTask({...newTask, title: e.target.value})} placeholder="¿Qué vas a hacer?" />
              </div>
              <div className="space-y-2">
                <Label>Categoría</Label>
                <select className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                  value={newTask.category} onChange={e => setNewTask({...newTask, category: e.target.value})}>
                  {TASK_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <Label>Duración estimada (min)</Label>
                <Input type="number" value={newTask.duration} onChange={e => setNewTask({...newTask, duration: +e.target.value})} />
              </div>
              <Button className="w-full" onClick={addTask} disabled={!newTask.title}>
                Crear actividad
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
