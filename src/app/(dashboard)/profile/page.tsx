"use client"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { Separator } from "@/components/ui/separator"
import { User, Mail, Moon, Sun, Globe, Bell, Palette, Ruler, Weight, Briefcase, Save } from "lucide-react"

const THEME_COLORS = [
  { name: "Azul", value: "blue", primary: "#3b82f6" },
  { name: "Verde", value: "green", primary: "#22c55e" },
  { name: "Morado", value: "purple", primary: "#8b5cf6" },
  { name: "Rojo", value: "red", primary: "#ef4444" },
  { name: "Naranja", value: "orange", primary: "#f97316" },
  { name: "Rosa", value: "pink", primary: "#ec4899" },
]

export default function ProfilePage() {
  const [user, setUser] = useState({
    name: "Usuario",
    email: "usuario@ejemplo.com",
    birthDate: "1995-06-15",
    height: 175,
    weight: 70,
    academicDegree: "Universitario",
    currentJob: "Desarrollador",
    wakeUpTime: "07:00",
    sleepTime: "23:00",
    availableHours: 8,
    energyPreference: "morning",
  })
  const [theme, setTheme] = useState("dark")
  const [themeColor, setThemeColor] = useState("blue")
  const [language, setLanguage] = useState("es")
  const [saved, setSaved] = useState(false)

  const saveProfile = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const [age] = useState(() =>
    user.birthDate
      ? Math.floor((Date.now() - new Date(user.birthDate).getTime()) / (365.25 * 86400000))
      : null
  )

  const bmi = user.height && user.weight
    ? (user.weight / ((user.height / 100) ** 2)).toFixed(1)
    : null

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Perfil</h1>
          <p className="text-muted-foreground mt-1">Configura tu cuenta y preferencias</p>
        </div>
        <Button onClick={saveProfile} className="gap-2">
          <Save className="h-4 w-4" /> {saved ? "Guardado" : "Guardar"}
        </Button>
      </div>

      <div className="grid gap-4 grid-cols-2 sm:grid-cols-4">
        <Card className="text-center"><CardContent className="pt-6"><div className="text-2xl font-bold">{age ?? "—"}</div><p className="text-xs text-muted-foreground mt-1">Edad</p></CardContent></Card>
        <Card className="text-center"><CardContent className="pt-6"><div className="text-2xl font-bold">{bmi ?? "—"}</div><p className="text-xs text-muted-foreground mt-1">IMC</p></CardContent></Card>
        <Card className="text-center"><CardContent className="pt-6"><div className="text-lg font-medium truncate">{user.academicDegree}</div><p className="text-xs text-muted-foreground mt-1">Grado académico</p></CardContent></Card>
        <Card className="text-center"><CardContent className="pt-6"><div className="text-lg font-medium truncate">{user.currentJob || "—"}</div><p className="text-xs text-muted-foreground mt-1">Trabajo</p></CardContent></Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><User className="h-5 w-5" /> Datos personales</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Nombre</Label>
              <Input value={user.name} onChange={e => setUser({...user, name: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input className="pl-10" value={user.email} onChange={e => setUser({...user, email: e.target.value})} />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Fecha de nacimiento</Label>
              <Input type="date" value={user.birthDate} onChange={e => setUser({...user, birthDate: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Grado académico</Label>
              <select className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                value={user.academicDegree} onChange={e => setUser({...user, academicDegree: e.target.value})}>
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
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Altura (cm)</Label>
              <div className="relative"><Ruler className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input type="number" className="pl-10" value={user.height} onChange={e => setUser({...user, height: +e.target.value})} /></div>
            </div>
            <div className="space-y-2">
              <Label>Peso (kg)</Label>
              <div className="relative"><Weight className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input type="number" className="pl-10" value={user.weight} onChange={e => setUser({...user, weight: +e.target.value})} /></div>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Trabajo actual</Label>
            <div className="relative"><Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input className="pl-10" value={user.currentJob} onChange={e => setUser({...user, currentJob: e.target.value})} /></div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Bell className="h-5 w-5" /> Preferencias de planificación</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Hora de despertar</Label>
              <Input type="time" value={user.wakeUpTime} onChange={e => setUser({...user, wakeUpTime: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Hora de dormir</Label>
              <Input type="time" value={user.sleepTime} onChange={e => setUser({...user, sleepTime: e.target.value})} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Horas disponibles por día</Label>
              <Input type="number" value={user.availableHours} onChange={e => setUser({...user, availableHours: +e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Preferencia de energía</Label>
              <select className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                value={user.energyPreference} onChange={e => setUser({...user, energyPreference: e.target.value})}>
                <option value="morning">Mañana</option>
                <option value="afternoon">Tarde</option>
                <option value="night">Noche</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Palette className="h-5 w-5" /> Personalización visual</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            <Label className="mb-0">Tema</Label>
            <Button variant={theme === "dark" ? "default" : "outline"} size="sm" onClick={() => setTheme("dark")} className="gap-2">
              <Moon className="h-4 w-4" /> Oscuro
            </Button>
            <Button variant={theme === "light" ? "default" : "outline"} size="sm" onClick={() => setTheme("light")} className="gap-2">
              <Sun className="h-4 w-4" /> Claro
            </Button>
          </div>
          <Separator />
          <div>
            <Label>Color del tema</Label>
            <div className="flex gap-3 mt-2">
              {THEME_COLORS.map(c => (
                <button
                  key={c.value}
                  className={`w-8 h-8 rounded-full transition-transform ${themeColor === c.value ? "ring-2 ring-offset-2 ring-offset-background scale-110" : ""}`}
                  style={{ background: c.primary }}
                  onClick={() => setThemeColor(c.value)}
                />
              ))}
            </div>
          </div>
          <Separator />
          <div className="flex items-center gap-4">
            <Label className="mb-0">Idioma</Label>
            <Button variant={language === "es" ? "default" : "outline"} size="sm" onClick={() => setLanguage("es")}>
              <Globe className="h-4 w-4 mr-2" /> Español
            </Button>
            <Button variant={language === "en" ? "default" : "outline"} size="sm" onClick={() => setLanguage("en")}>
              <Globe className="h-4 w-4 mr-2" /> English
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
