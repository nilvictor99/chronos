export interface User {
  id: string
  name: string | null
  email: string | null
  image: string | null
  birthDate: Date | null
  height: number | null
  weight: number | null
  academicDegree: string | null
  currentJob: string | null
  availableHoursPerDay: number | null
  wakeUpTime: string | null
  sleepTime: string | null
  energyPreference: string | null
  onboardingComplete: boolean
  preferredLang: string
  theme: string
  themeColor: string
  sidebarStyle: string
  notificationsEnabled: boolean
}

export interface Skill {
  id: string
  name: string
  description: string | null
  category: string
  icon: string | null
  minAge: number | null
  maxAge: number | null
  level: number
  parentId: string | null
  prerequisites: string | null
  children?: Skill[]
  userSkill?: UserSkill
}

export interface UserSkill {
  id: string
  userId: string
  skillId: string
  currentLevel: number
  targetLevel: number
  progress: number
  status: string
  skill?: Skill
}

export interface Goal {
  id: string
  title: string
  description: string | null
  category: string
  priority: number
  status: string
  targetDate: Date | null
  progress: number
  milestones?: Milestone[]
}

export interface Milestone {
  id: string
  title: string
  completed: boolean
  order: number
}

export interface Activity {
  id: string
  title: string
  description: string | null
  category: string
  type: string
  status: string
  priority: number
  duration: number | null
  scheduledDate: Date | null
  dueDate: Date | null
}

export interface ScheduleBlock {
  id: string
  dayOfWeek: number
  startTime: string
  endTime: string
  activityType: string
  title: string
  description: string | null
  color: string
  isRecurring: boolean
}

export interface DailyLog {
  id: string
  date: Date
  mood: number | null
  notes: string | null
  blocksCompleted: number
  blocksTotal: number
  questionnaireAnswered: boolean
}

export interface DashboardData {
  user: User
  todayProgress: { completed: number; total: number }
  weeklyStreak: number
  pendingTasks: Activity[]
  inProgressSkills: UserSkill[]
  weeklyActivity: { day: string; hours: number }[]
  goalProgress: { category: string; completed: number; total: number }[]
  skillDistribution: { name: string; level: number }[]
}
