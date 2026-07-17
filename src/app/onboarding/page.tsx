"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ArrowRight, ArrowLeft, Check, Sparkles } from "lucide-react"

const STEPS = [
  { id: "personal", title: "Datos personales", description: "Cuéntanos sobre ti" },
  { id: "time", title: "Tiempo disponible", description: "¿Cuánto tiempo tienes?" },
  { id: "skills", title: "Habilidades", description: "¿Qué sabes hacer?" },
  { id: "goals", title: "Metas", description: "¿Qué quieres lograr?" },
  { id: "preferences", title: "Preferencias", description: "Tus preferencias" },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    name: "", birthDate: "", height: "", weight: "",
    academicDegree: "", currentJob: "",
    availableHoursPerDay: 8, wakeUpTime: "07:00", sleepTime: "23:00",
    energyPreference: "morning",
    skills: [] as string[],
    goals: [] as { title: string; category: string }[],
  })

  const progress = ((step + 1) / STEPS.length) * 100

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(step + 1)
    else complete()
  }

  const complete = async () => {
    await fetch("/api/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
    router.push("/dashboard")
  }

  const skillOptions = [
    "Comunicación", "Trabajo en equipo", "Liderazgo", "Programación",
    "Diseño", "Escritura", "Gestión de proyectos", "Ventas",
    "Idiomas", "Análisis de datos", "Creatividad", "Resolución de problemas",
  ]

  const toggleSkill = (skill: string) => {
    setForm(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill],
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-4">
            <Sparkles className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold">Configura tu Chronos</h1>
          <p className="text-muted-foreground mt-2">Responde estas preguntas para crear tu plan personalizado</p>
        </div>

        <div className="mb-8">
          <Progress value={progress} className="h-2" />
          <p className="text-sm text-muted-foreground text-center mt-2">
            Paso {step + 1} de {STEPS.length}: {STEPS[step].title}
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{STEPS[step].title}</CardTitle>
            <CardDescription>{STEPS[step].description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {step === 0 && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Fecha de nacimiento</Label>
                    <Input type="date" value={form.birthDate} onChange={e => setForm({...form, birthDate: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Nombre</Label>
                    <Input value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Altura (cm)</Label>
                    <Input type="number" value={form.height} onChange={e => setForm({...form, height: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Peso (kg)</Label>
                    <Input type="number" value={form.weight} onChange={e => setForm({...form, weight: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Grado académico</Label>
                  <select className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                    value={form.academicDegree} onChange={e => setForm({...form, academicDegree: e.target.value})}>
                    <option value="">Seleccionar...</option>
                    <option value="Sin estudios">Sin estudios</option>
                    <option value="Primaria">Primaria</option>
                    <option value="Secundaria">Secundaria</option>
                    <option value="Bachillerato">Bachillerato</option>
                    <option value="Técnico">Técnico</option>
                    <option value="Universitario">Universitario</option>
                    <option value="Maestría">Maestría</option>
                    <option value="Doctorado">Doctorado</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Trabajo actual</Label>
                  <Input value={form.currentJob} onChange={e => setForm({...form, currentJob: e.target.value})} placeholder="Ej: Desarrollador" />
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <div className="space-y-2">
                  <Label>Horas disponibles por día</Label>
                  <Input type="number" min={1} max={24} value={form.availableHoursPerDay}
                    onChange={e => setForm({...form, availableHoursPerDay: +e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Hora de despertar</Label>
                    <Input type="time" value={form.wakeUpTime} onChange={e => setForm({...form, wakeUpTime: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Hora de dormir</Label>
                    <Input type="time" value={form.sleepTime} onChange={e => setForm({...form, sleepTime: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Preferencia de energía</Label>
                  <select className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                    value={form.energyPreference} onChange={e => setForm({...form, energyPreference: e.target.value})}>
                    <option value="morning">Mañana (más energía temprano)</option>
                    <option value="afternoon">Tarde</option>
                    <option value="night">Noche</option>
                  </select>
                </div>
              </>
            )}

            {step === 2 && (
              <div>
                <Label>¿Qué habilidades tienes o quieres desarrollar?</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {skillOptions.map(skill => (
                    <Button
                      key={skill}
                      variant={form.skills.includes(skill) ? "default" : "outline"}
                      className="justify-start"
                      onClick={() => toggleSkill(skill)}
                    >
                      {form.skills.includes(skill) && <Check className="h-4 w-4 mr-2" />}
                      {skill}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <Label>Metas a corto, mediano y largo plazo</Label>
                {["Aprender una nueva habilidad", "Mejorar condición física", "Leer más libros", "Cambiar de trabajo"].map(goal => (
                  <Button
                    key={goal}
                    variant={form.goals.some(g => g.title === goal) ? "default" : "outline"}
                    className="w-full justify-start"
                    onClick={() => {
                      const exists = form.goals.find(g => g.title === goal)
                      setForm({
                        ...form,
                        goals: exists
                          ? form.goals.filter(g => g.title !== goal)
                          : [...form.goals, { title: goal, category: "personal" }],
                      })
                    }}
                  >
                    {form.goals.some(g => g.title === goal) && <Check className="h-4 w-4 mr-2" />}
                    {goal}
                  </Button>
                ))}
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6 text-center py-4">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Sparkles className="h-10 w-10 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">¡Todo listo!</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Con esta información Chronos creará un plan personalizado para ti.
                  </p>
                </div>
                <div className="bg-muted rounded-lg p-4 text-left text-sm space-y-2">
                  <p><strong>Horario:</strong> {form.wakeUpTime} - {form.sleepTime}</p>
                  <p><strong>Horas disponibles:</strong> {form.availableHoursPerDay}h/día</p>
                  <p><strong>Habilidades seleccionadas:</strong> {form.skills.length}</p>
                  <p><strong>Metas:</strong> {form.goals.length}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex justify-between mt-6">
          <Button variant="outline" onClick={() => step > 0 && setStep(step - 1)} disabled={step === 0}>
            <ArrowLeft className="h-4 w-4 mr-2" /> Anterior
          </Button>
          <Button onClick={handleNext}>
            {step === STEPS.length - 1 ? "Comenzar" : "Siguiente"}
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  )
}
