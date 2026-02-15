"use client"

import { useState, useCallback } from "react"
import { type Task } from "@/services/mockServer" // Use shared type
import { useTasks } from "@/context/TaskContext"
import { StatsCards } from "@/components/stats-cards"
import { TaskTable } from "@/components/task-table"
import { TaskModal } from "@/components/task-modal"

export default function DashboardPage() {
  const { tasks, loading, addTask, editTask, removeTask } = useTasks()
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)

  const handleAddTask = useCallback(() => {
    setEditingTask(null)
    setModalOpen(true)
  }, [])

  const handleEditTask = useCallback((task: Task) => {
    setEditingTask(task)
    setModalOpen(true)
  }, [])

  const handleDeleteTask = useCallback((id: string) => {
    removeTask(id)
  }, [removeTask])

  const handleSaveTask = useCallback(
    async (data: Omit<Task, "id"> & { id?: string }) => {
      if (data.id) {
        await editTask(data.id, data)
      } else {
        await addTask(data)
      }
      setModalOpen(false)
    },
    [addTask, editTask]
  )

  if (loading) {
    return <div className="flex items-center justify-center p-8">Loading...</div>
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Overview of your task management activity
        </p>
      </div>

      <StatsCards tasks={tasks} />

      <TaskTable
        tasks={tasks}
        onAddTask={handleAddTask}
        onEditTask={handleEditTask}
        onDeleteTask={handleDeleteTask}
      />

      <TaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveTask}
        task={editingTask}
      />
    </div>
  )
}
