import React, { useMemo, useState } from 'react'
import Header from './components/Header'
import StatsBar from './components/StatsBar'
import KanbanColumn from './components/KanbanColumn'
import TaskFormModal from './components/TaskFormModal'
import { COLUMNS, INITIAL_TASKS } from './data/initialTasks'
import { useLocalStorage } from './hooks/useLocalStorage'

export default function App() {
  const [tasks, setTasks] = useLocalStorage('flowboard_kanban_tasks_v1', INITIAL_TASKS)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPriority, setSelectedPriority] = useState('Tümü')
  const [selectedCategory, setSelectedCategory] = useState('Tümü')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const q = searchQuery.toLowerCase().trim()
      const matchesSearch =
        !q ||
        task.title.toLowerCase().includes(q) ||
        task.description.toLowerCase().includes(q)
      const matchesPriority = selectedPriority === 'Tümü' || task.priority === selectedPriority
      const matchesCategory = selectedCategory === 'Tümü' || task.category === selectedCategory
      return matchesSearch && matchesPriority && matchesCategory
    })
  }, [tasks, searchQuery, selectedPriority, selectedCategory])

  const handleAddTask = (newTask) => {
    setTasks((prev) => [newTask, ...prev])
  }

  const handleMoveTask = (taskId, nextStatus) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, status: nextStatus } : task))
    )
  }

  const handleDeleteTask = (taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId))
  }

  const handleResetDemo = () => {
    setTasks(INITIAL_TASKS)
    setSearchQuery('')
    setSelectedPriority('Tümü')
    setSelectedCategory('Tümü')
  }

  return (
    <div className="min-h-screen bg-slate-100 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedPriority={selectedPriority}
          setSelectedPriority={setSelectedPriority}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          onOpenNewTask={() => setIsModalOpen(true)}
          onResetDemo={handleResetDemo}
        />

        <StatsBar tasks={tasks} />

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {COLUMNS.map((column) => (
            <KanbanColumn
              key={column.id}
              column={column}
              tasks={filteredTasks.filter((t) => t.status === column.id)}
              onMove={handleMoveTask}
              onDelete={handleDeleteTask}
            />
          ))}
        </main>

        <TaskFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onAddTask={handleAddTask}
        />
      </div>
    </div>
  )
}
