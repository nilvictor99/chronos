"use client"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp, Target, Zap, CalendarCheck,
  ArrowRight, Sparkles
} from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, Cell } from "recharts"

const weeklyData = [
  { day: "Lun", horas: 4, completado: 80 },
  { day: "Mar", horas: 6, completado: 90 },
  { day: "Mié", horas: 5, completado: 70 },
  { day: "Jue", horas: 7, completado: 85 },
  { day: "Vie", horas: 3, completado: 60 },
  { day: "Sáb", horas: 2, completado: 50 },
  { day: "Dom", horas: 0, completado: 0 },
]

const categoryData = [
  { category: "Aprendizaje", horas: 12, color: "#3b82f6" },
  { category: "Salud", horas: 8, color: "#22c55e" },
  { category: "Trabajo", horas: 15, color: "#8b5cf6" },
  { category: "Personal", horas: 5, color: "#ec4899" },
]

export default function DashboardPage() {
  const [greeting] = useState(() => {
    const hour = new Date().getHours()
    if (hour < 12) return "Buenos días"
    if (hour < 18) return "Buenas tardes"
    return "Buenas noches"
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{greeting} 👋</h1>
          <p className="text-muted-foreground mt-1">Aquí tienes tu resumen de hoy</p>
        </div>
        <Button className="gap-2">
          <Sparkles className="h-4 w-4" /> Generar plan del día
        </Button>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Progreso hoy</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4/6</div>
            <Progress value={67} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">67% completado</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Racha</CardTitle>
            <CalendarCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7 días 🔥</div>
            <p className="text-xs text-muted-foreground mt-1">Tu mejor racha: 14 días</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Metas activas</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground mt-1">2 cerca de completarse</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Habilidades</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3/10</div>
            <Progress value={30} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">30% completado</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Actividad semanal</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="colorHoras" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="day" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Area type="monotone" dataKey="horas" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorHoras)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Tiempo por categoría</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="category" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Bar dataKey="horas" radius={[4, 4, 0, 0]}>
                  {categoryData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Tareas pendientes hoy</CardTitle>
            <Button variant="ghost" size="sm" className="gap-1">
              Ver todas <ArrowRight className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            {[
              { title: "Estudiar React 30 min", category: "Aprendizaje", priority: "Alta" },
              { title: "Ejercicio matutino", category: "Salud", priority: "Alta" },
              { title: "Leer 10 páginas", category: "Personal", priority: "Media" },
              { title: "Revisar correo", category: "Trabajo", priority: "Baja" },
            ].map((task, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    task.priority === "Alta" ? "bg-destructive" : task.priority === "Media" ? "bg-yellow-500" : "bg-muted-foreground"
                  }`} />
                  <div>
                    <p className="text-sm font-medium">{task.title}</p>
                    <span className="text-xs text-muted-foreground">{task.category}</span>
                  </div>
                </div>
                <Badge variant={task.priority === "Alta" ? "destructive" : task.priority === "Media" ? "warning" : "secondary"}>
                  {task.priority}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Habilidades en progreso</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "Programación", level: 65, status: "Aprendiendo" },
              { name: "Comunicación", level: 80, status: "Avanzado" },
              { name: "Liderazgo", level: 30, status: "Principiante" },
            ].map((skill, i) => (
              <div key={i}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">{skill.name}</span>
                  <span className="text-xs text-muted-foreground">{skill.level}%</span>
                </div>
                <Progress value={skill.level} className="h-2" />
                <span className="text-xs text-muted-foreground">{skill.status}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Heatmap de actividad (últimos 30 días)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-1 flex-wrap">
            {Array.from({ length: 30 }, (_, i) => {
              const intensity = ((i * 17 + 31) % 100) / 100
              return (
                <div
                  key={i}
                  className="w-4 h-4 rounded-sm"
                  style={{
                    background: intensity > 0.7 ? "hsl(var(--primary))" : intensity > 0.4 ? "hsl(var(--primary) / 0.6)" : intensity > 0.1 ? "hsl(var(--primary) / 0.3)" : "hsl(var(--muted))",
                  }}
                  title={`Día ${i + 1}`}
                />
              )
            })}
          </div>
          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
            <span>Menos</span>
            <div className="w-3 h-3 rounded-sm bg-muted" />
            <div className="w-3 h-3 rounded-sm" style={{ background: "hsl(var(--primary) / 0.3)" }} />
            <div className="w-3 h-3 rounded-sm" style={{ background: "hsl(var(--primary) / 0.6)" }} />
            <div className="w-3 h-3 rounded-sm" style={{ background: "hsl(var(--primary))" }} />
            <span>Más</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
