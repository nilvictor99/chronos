# Chronos — Planificación inteligente de vida y habilidades

Chronos es una aplicación web progresiva (PWA) que ayuda a las personas a organizarse de forma inteligente a partir de cuestionarios periódicos. La idea central es que el usuario invierte poco tiempo: **solo responde encuestas** y la app se encarga del resto (planificación, recordatorios y seguimiento).

---

## 1) ¿De qué se trata Chronos?

Chronos transforma información personal en un sistema de planificación continuo mediante:

- **Cuestionarios iniciales y periódicos** para evaluar:
  - habilidades actuales y deseadas
  - metas
  - tiempo disponible
  - estilo de vida / energía
- **Generación automática de horarios** (semanales y/o mensuales).
- **Asignación inteligente de tareas y actividades** según nivel actual y objetivos.
- **Seguimiento visual del progreso** mediante un dashboard.
- **Crecimiento personal**: habilidades, hábitos y metas.

**Objetivo principal:** el usuario completa cuestionarios; la aplicación genera el plan, lo actualiza y muestra el impacto.

---

## 2) Stack tecnológico (propuesta)

### Frontend

- **Next.js 15 (App Router)** + **React 19**
  - rendimiento, SEO y buena experiencia de desarrollo
- **UI Components + Tailwind CSS**
  - interfaz moderna, accesible y personalizable

### Backend

- **NextAuth.js** (u otro proveedor: Clerk / Supabase Auth)
  - autenticación segura y sencilla

### Base de datos

- **PostgreSQL**
  - robusta y relacional
- **Prisma + TypeScript**
  - excelente DX y tipado

### Gráficos

- **Recharts o Tremor + Shadcn Charts**
  - visuales modernos y consistentes

### Notificaciones

- **Resend o Nodemailer**
  - envío confiable de emails

### Internacionalización (i18n)

- **next-intl o i18next**
  - soporte de Español / Inglés

### Contenedor / despliegue

- **Docker + Docker Compose**
  - despliegue y desarrollo más fáciles
- Preparado para **Vercel / Railway / Docker**

---

## 3) Módulos / páginas de la aplicación

### A. Autenticación

- Registro / Login (email + contraseña + login social)
- Recuperación de contraseña

### B. Onboarding inicial

Cuestionario detallado con:

- datos personales (edad, IMC, nivel académico, trabajo)
- tiempo disponible por día/semana
- habilidades actuales y deseadas
- metas a corto, mediano y largo plazo
- preferencias de horario y energía

### C. Dashboard principal

- bienvenida personalizada
- progreso semanal (streak + indicador visual)
- horario del día actual
- tareas pendientes para hoy
- habilidades en progreso (barra de nivel)
- gráficos:
  - tiempo invertido por categoría
  - progreso de metas
  - distribución de habilidades
- heatmap de actividad

### D. Actividades (Tareas)

- lista de tareas diarias/semanales
- CRUD: crear, editar, completar y posponer
- categorías (Aprendizaje, Salud, Trabajo, Personal, etc.)
- sugerencias automáticas (opcional con IA)

### E. Metas

- listado de metas con progreso
- desglose automático en hitos y tareas
- historial de metas completadas

### F. Horarios (Schedule)

- horario semanal automático
- vista diaria, semanal y mensual
- editor drag & drop (si aplica al MVP)
- detección de conflictos
- modo manual / automático

### G. Habilidades (Skills)

- catálogo de habilidades
- nivel actual y objetivo
- árbol de habilidades (relaciones y prerequisitos)
- recomendaciones de aprendizaje
- evaluaciones periódicas

### H. Perfil y configuración (completo)

- datos personales
- correo (para notificaciones)
- personalización visual:
  - tema claro / oscuro
  - temas (verde, azul, morado, rojo, etc.)
  - color primario/secundario, fuente y tamaño
  - estilo de sidebar (plegable, fijo, superior)
- idioma (Español / Inglés)
- notificaciones (activar/desactivar tipos)
- preferencias de planificación (horas de sueño, días libres, etc.)
- exportar / importar datos

---

## 4) Sistema de notificaciones

1. El usuario configura su correo en el perfil.
2. La aplicación guarda el correo en la base de datos.
3. Se envían emails con recordatorios mediante **Resend** (recomendado) o **Nodemailer**.

Ejemplos de recordatorios:

- **Tareas del día** (por ejemplo, a las 7:00 AM)
- recordatorio de completar encuesta semanal
- resumen semanal de progreso (domingo)
- recordatorios de hábitos o sesiones de estudio

---

## 5) Scripts de inicio

### 5.1 Inicio con Docker (`start-docker.sh`)

```bash
bash start-docker.sh
```

**Qué hace automáticamente:**
1. Verifica/crea el archivo `.env`
2. Genera el cliente Prisma
3. Construye las imágenes Docker (`docker compose build`)
4. Levanta servicios (`docker compose up -d`)
5. Espera a que PostgreSQL esté listo
6. Ejecuta migraciones (`prisma db push`)
7. Siembra datos iniciales (`prisma db seed`)
8. Muestra la URL y comandos útiles

### 5.2 Inicio sin Docker (`start.sh`)

```bash
bash start.sh
```

**Qué hace automáticamente:**
1. Verifica Node.js y PostgreSQL
2. Verifica/crea el archivo `.env`
3. Instala dependencias (`npm install`)
4. Genera el cliente Prisma
5. Migra la base de datos (`prisma db push`)
6. Siembra datos iniciales
7. Inicia el servidor de desarrollo (`npm run dev`)

### 5.3 Dockerización

Se usa un `docker-compose.yml` con:

- contenedor **Next.js** (build multi-stage, Node 22 Alpine)
- contenedor **PostgreSQL 16**
- volúmenes para persistencia de datos
- healthcheck para orden de inicio
- variables de entorno desde `.env`

---

## 6) Funcionalidades extra recomendadas (roadmap)

- **PWA**: instalación en móvil y experiencia tipo app
- modo oscuro automático según sistema
- animaciones suaves (Framer Motion)
- accesibilidad (ARIA labels)
- responsive 100%
- sistema de logros / badges
- historial de actividad
- expansión futura con IA (p. ej., OpenAI) para mejorar sugerencias
