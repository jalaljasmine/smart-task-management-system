import { FolderKanban, Users, Calendar } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const projects = [
  {
    name: "Website Redesign",
    description: "Revamp the marketing site with a modern look and improved UX",
    members: 5,
    tasks: 24,
    dueDate: "Mar 15, 2026",
    status: "Active",
  },
  {
    name: "Mobile App v2",
    description: "Build the next version of the mobile app with new features",
    members: 8,
    tasks: 42,
    dueDate: "Apr 30, 2026",
    status: "Active",
  },
  {
    name: "API Integration",
    description: "Connect third-party APIs for payment and analytics",
    members: 3,
    tasks: 15,
    dueDate: "Feb 28, 2026",
    status: "On Hold",
  },
  {
    name: "Analytics Dashboard",
    description: "Create real-time analytics dashboard for internal metrics",
    members: 4,
    tasks: 18,
    dueDate: "May 10, 2026",
    status: "Planning",
  },
]

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Projects</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track and manage your active projects
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.name}
            className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <FolderKanban className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{project.name}</h3>
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                </div>
              </div>
              <Badge
                variant="outline"
                className={
                  project.status === "Active"
                    ? "border-success/30 bg-success/10 text-success"
                    : project.status === "On Hold"
                    ? "border-warning/30 bg-warning/10 text-warning"
                    : "border-primary/30 bg-primary/10 text-primary"
                }
              >
                {project.status}
              </Badge>
            </div>

            <div className="flex items-center gap-5 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Users className="h-4 w-4" />
                <span>{project.members} members</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FolderKanban className="h-4 w-4" />
                <span>{project.tasks} tasks</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                <span>{project.dueDate}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
