"use client"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Zap, Search, ChevronDown, ChevronRight, Star } from "lucide-react"

const skillsData = [
  { id: 1, name: "Programación", category: "Tecnológica", level: 3, maxLevel: 5, progress: 65, status: "learning", children: ["JavaScript", "TypeScript", "React", "Node.js"] },
  { id: 2, name: "Comunicación", category: "Social", level: 4, maxLevel: 5, progress: 80, status: "mastered", children: ["Escritura", "Oratoria", "Negociación"] },
  { id: 3, name: "Liderazgo", category: "Social", level: 2, maxLevel: 5, progress: 35, status: "learning", children: ["Gestión equipos", "Delegación", "Motivación"] },
  { id: 4, name: "Creatividad", category: "Cognitiva", level: 3, maxLevel: 5, progress: 55, status: "learning", children: ["Design Thinking", "Brainstorming", "Storytelling"] },
  { id: 5, name: "Análisis de datos", category: "Analítica", level: 2, maxLevel: 5, progress: 30, status: "pending", children: ["SQL", "Python", "Estadística", "Visualización"] },
  { id: 6, name: "Gestión del tiempo", category: "Organizativa", level: 3, maxLevel: 5, progress: 60, status: "learning", children: ["Priorización", "Planificación", "Pomodoro"] },
]

const SKILL_LEVELS = [
  { value: 1, label: "Novato", color: "bg-red-500" },
  { value: 2, label: "Principiante", color: "bg-orange-500" },
  { value: 3, label: "Intermedio", color: "bg-yellow-500" },
  { value: 4, label: "Avanzado", color: "bg-blue-500" },
  { value: 5, label: "Experto", color: "bg-green-500" },
]

export default function SkillsPage() {
  const [search, setSearch] = useState("")
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const filteredSkills = skillsData.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.category.toLowerCase().includes(search.toLowerCase())
  )

  const stats = {
    total: skillsData.length,
    mastered: skillsData.filter(s => s.status === "mastered").length,
    learning: skillsData.filter(s => s.status === "learning").length,
    pending: skillsData.filter(s => s.status === "pending").length,
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Habilidades</h1>
          <p className="text-muted-foreground mt-1">Desarrolla tu potencial</p>
        </div>
      </div>

      <div className="grid gap-4 grid-cols-2 sm:grid-cols-4">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Totales</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">{stats.total}</div></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Dominadas</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold text-green-500">{stats.mastered}</div></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Aprendiendo</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold text-yellow-500">{stats.learning}</div></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Pendientes</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold text-muted-foreground">{stats.pending}</div></CardContent></Card>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Buscar habilidades..." className="pl-10" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="space-y-4">
        {filteredSkills.map(skill => {
          const levelInfo = SKILL_LEVELS[skill.level - 1]
          return (
            <Card key={skill.id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${levelInfo.color} bg-opacity-20`}>
                      <Zap className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{skill.name}</p>
                        <Badge variant="outline">{skill.category}</Badge>
                        <Badge variant={skill.status === "mastered" ? "success" : skill.status === "learning" ? "warning" : "secondary"}>
                          {skill.status === "mastered" ? "Dominada" : skill.status === "learning" ? "En progreso" : "Pendiente"}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }, (_, i) => (
                            <Star key={i} className={`h-3.5 w-3.5 ${i < skill.level ? "text-yellow-500 fill-yellow-500" : "text-muted"}`} />
                          ))}
                          <span className="text-xs text-muted-foreground ml-1">{levelInfo.label}</span>
                        </div>
                        <Progress value={skill.progress} className="w-24 h-1.5" />
                        <span className="text-xs text-muted-foreground">{skill.progress}%</span>
                      </div>
                    </div>
                  </div>
                  {skill.children.length > 0 && (
                    <Button variant="ghost" size="sm" onClick={() => setExpandedId(expandedId === skill.id ? null : skill.id)}>
                      {expandedId === skill.id ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                    </Button>
                  )}
                </div>
                {expandedId === skill.id && skill.children.length > 0 && (
                  <div className="mt-4 pl-14 grid grid-cols-2 gap-2">
                    {skill.children.map((child, i) => (
                      <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-muted/50">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="text-sm">{child}</span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
