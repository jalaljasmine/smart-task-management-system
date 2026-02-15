export type Priority = "Low" | "Medium" | "High"
export type Status = "To Do" | "In Progress" | "Done"

export interface Task {
  id: string
  title: string
  description: string
  priority: Priority
  status: Status
  dueDate: string
}

export const mockTasks: Task[] = [
  {
    id: "1",
    title: "Design landing page wireframe",
    description: "Create wireframes for the new marketing landing page",
    priority: "High",
    status: "In Progress",
    dueDate: "2026-02-18",
  },
  {
    id: "2",
    title: "Fix authentication bug",
    description: "Resolve login issue with OAuth provider",
    priority: "High",
    status: "To Do",
    dueDate: "2026-02-16",
  },
  {
    id: "3",
    title: "Update user documentation",
    description: "Revise getting started guide for v2.0",
    priority: "Medium",
    status: "Done",
    dueDate: "2026-02-12",
  },
  {
    id: "4",
    title: "Database migration script",
    description: "Write migration script for new schema changes",
    priority: "High",
    status: "In Progress",
    dueDate: "2026-02-17",
  },
  {
    id: "5",
    title: "Implement search feature",
    description: "Add full-text search across tasks and projects",
    priority: "Medium",
    status: "To Do",
    dueDate: "2026-02-22",
  },
  {
    id: "6",
    title: "Code review for PR #142",
    description: "Review pull request for notification module",
    priority: "Low",
    status: "Done",
    dueDate: "2026-02-10",
  },
  {
    id: "7",
    title: "Set up CI/CD pipeline",
    description: "Configure GitHub Actions for automated testing",
    priority: "Medium",
    status: "Done",
    dueDate: "2026-02-08",
  },
  {
    id: "8",
    title: "Prepare sprint retrospective",
    description: "Compile notes and action items from Sprint 14",
    priority: "Low",
    status: "To Do",
    dueDate: "2026-02-20",
  },
  {
    id: "9",
    title: "Optimize API response times",
    description: "Investigate slow endpoints and apply caching",
    priority: "High",
    status: "To Do",
    dueDate: "2026-02-14",
  },
  {
    id: "10",
    title: "Create onboarding flow",
    description: "Design and implement new user onboarding experience",
    priority: "Medium",
    status: "In Progress",
    dueDate: "2026-02-25",
  },
  {
    id: "11",
    title: "Write unit tests for auth module",
    description: "Achieve 90% coverage on authentication module",
    priority: "Low",
    status: "Done",
    dueDate: "2026-02-09",
  },
  {
    id: "12",
    title: "Update dependencies",
    description: "Upgrade all packages to latest stable versions",
    priority: "Low",
    status: "To Do",
    dueDate: "2026-02-28",
  },
]

export const weeklyCompletedData = [
  { week: "Week 1", completed: 5 },
  { week: "Week 2", completed: 8 },
  { week: "Week 3", completed: 3 },
  { week: "Week 4", completed: 12 },
  { week: "Week 5", completed: 7 },
  { week: "Week 6", completed: 10 },
  { week: "Week 7", completed: 6 },
  { week: "Week 8", completed: 9 },
]
