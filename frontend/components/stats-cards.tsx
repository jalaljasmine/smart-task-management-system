import { ListChecks, CheckCircle2, Clock, AlertTriangle } from "lucide-react"
import type { Task } from "@/lib/mock-data"

interface StatsCardsProps {
  tasks: Task[]
}

export function StatsCards({ tasks }: StatsCardsProps) {
  const total = tasks.length
  const completed = tasks.filter((t) => t.status === "Done").length
  const pending = tasks.filter((t) => t.status === "To Do" || t.status === "In Progress").length
  const overdue = tasks.filter((t) => {
    const due = new Date(t.dueDate)
    const now = new Date()
    return t.status !== "Done" && due < now
  }).length

  const stats = [
    {
      label: "Total Tasks",
      value: total,
      icon: ListChecks,
      iconBg: "bg-primary/10",
      iconColor: "text-primary",
    },
    {
      label: "Completed",
      value: completed,
      icon: CheckCircle2,
      iconBg: "bg-success/10",
      iconColor: "text-success",
    },
    {
      label: "Pending",
      value: pending,
      icon: Clock,
      iconBg: "bg-warning/10",
      iconColor: "text-warning",
    },
    {
      label: "Overdue",
      value: overdue,
      icon: AlertTriangle,
      iconBg: "bg-destructive/10",
      iconColor: "text-destructive",
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-sm"
        >
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${stat.iconBg}`}
          >
            <stat.icon className={`h-6 w-6 ${stat.iconColor}`} />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
