"use client"
import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import Sidebar from "@/components/shared/sidebar"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { status } = useSession()

  if (status === "unauthenticated") redirect("/login")
  if (status === "loading") {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-lg text-muted-foreground">Cargando...</div>
      </div>
    )
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-6 lg:p-8 bg-background">
        {children}
      </main>
    </div>
  )
}
