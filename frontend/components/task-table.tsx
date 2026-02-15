"use client"

import { useState, useMemo } from "react"
import { format } from "date-fns"
import { Plus, Pencil, Trash2, ArrowUpDown } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Task, Status } from "@/lib/mock-data"

interface TaskTableProps {
  tasks: Task[]
  onAddTask: () => void
  onEditTask: (task: Task) => void
  onDeleteTask: (id: string) => void
}

function PriorityBadge({ priority }: { priority: string }) {
  const classes: Record<string, string> = {
    High: "border-destructive/30 bg-destructive/10 text-destructive",
    Medium: "border-warning/30 bg-warning/10 text-warning",
    Low: "border-success/30 bg-success/10 text-success",
  }
  return (
    <Badge variant="outline" className={classes[priority]}>
      {priority}
    </Badge>
  )
}

function StatusBadge({ status }: { status: string }) {
  const classes: Record<string, string> = {
    "To Do": "border-muted-foreground/30 bg-muted text-muted-foreground",
    "In Progress": "border-primary/30 bg-primary/10 text-primary",
    Done: "border-success/30 bg-success/10 text-success",
  }
  return (
    <Badge variant="outline" className={classes[status]}>
      {status}
    </Badge>
  )
}

export function TaskTable({ tasks, onAddTask, onEditTask, onDeleteTask }: TaskTableProps) {
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [sortAsc, setSortAsc] = useState(true)

  const filtered = useMemo(() => {
    let result = [...tasks]
    if (statusFilter !== "all") {
      result = result.filter((t) => t.status === statusFilter)
    }
    result.sort((a, b) => {
      const dateA = new Date(a.dueDate).getTime()
      const dateB = new Date(b.dueDate).getTime()
      return sortAsc ? dateA - dateB : dateB - dateA
    })
    return result
  }, [tasks, statusFilter, sortAsc])

  return (
    <div className="rounded-xl border border-border bg-card shadow-sm">
      <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <h2 className="text-lg font-semibold text-foreground">Tasks</h2>
        <div className="flex items-center gap-3">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-9 w-40 text-sm">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="To Do">To Do</SelectItem>
              <SelectItem value="In Progress">In Progress</SelectItem>
              <SelectItem value="Done">Done</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={onAddTask} size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Add Task</span>
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="min-w-[200px]">Task Name</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>
                <button
                  onClick={() => setSortAsc(!sortAsc)}
                  className="flex items-center gap-1 font-medium"
                >
                  Due Date
                  <ArrowUpDown className="h-3.5 w-3.5" />
                </button>
              </TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
                  No tasks found.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((task) => (
                <TableRow key={task.id}>
                  <TableCell className="font-medium text-foreground">
                    {task.title}
                  </TableCell>
                  <TableCell>
                    <PriorityBadge priority={task.priority} />
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={task.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {format(new Date(task.dueDate), "MMM d, yyyy")}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-primary"
                        onClick={() => onEditTask(task)}
                        aria-label={`Edit ${task.title}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        onClick={() => onDeleteTask(task.id)}
                        aria-label={`Delete ${task.title}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
