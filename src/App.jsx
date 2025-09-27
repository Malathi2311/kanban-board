import React, { useState } from 'react'
import { useTasks } from './context/TaskContext'
import Column from './Column'
import TaskModal from './TaskModal'
import TaskForm from './TaskForm'


import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'

import { sortableKeyboardCoordinates } from '@dnd-kit/sortable'


export default function App() {
  const { data, addTask, updateTask, deleteTask, moveTask } = useTasks()
  const [showNewForColumn, setShowNewForColumn] = useState(false)
  const [activeTaskId, setActiveTaskId] = useState(null)
  const [editingTaskId, setEditingTaskId] = useState(null)


  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  function findTaskColumn(taskId) {
    return Object.keys(data.columns).find(colId => data.columns[colId].taskIds.includes(taskId))
  }


  function handleAdd(vals) {
    addTask(vals)
    setShowNewForColumn(false)
  }


  function handleEditSubmit(taskId, vals) {
    updateTask(taskId, vals)
    const from = findTaskColumn(taskId)
    if (vals.status && vals.status !== from) {
      moveTask({ taskId, fromColumnId: from, toColumnId: vals.status, index: 0 })
    }
    setEditingTaskId(null)
  }

  function handleDelete(taskId) {
    if (!confirm('Delete task?')) return
    deleteTask(taskId)
  }


  function onDragEnd(event) {
    const { active, over } = event
    if (!over) return
    const activeId = active.id
    const overId = over.id
    const fromColumnId = findTaskColumn(activeId)
    let toColumnId = null
    let index = 0

    if (data.columns[overId]) {
      toColumnId = overId
      index = 0
    } else {
      const overTaskId = overId
      toColumnId = findTaskColumn(overTaskId)
      index = data.columns[toColumnId].taskIds.indexOf(overTaskId)
    }

    if (!toColumnId) return
    if (fromColumnId === toColumnId) {
      const currentIndex = data.columns[fromColumnId].taskIds.indexOf(activeId)
      if (currentIndex === index) return
      moveTask({ taskId: activeId, fromColumnId, toColumnId, index })
    } else {
      moveTask({ taskId: activeId, fromColumnId, toColumnId, index })
    }
  }


  const columns = Object.values(data.columns)
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Kanban Board</h1>
          <div className="flex gap-2 items-center">
            <button onClick={() => setShowNewForColumn('todo')} className="px-3 py-1 rounded bg-indigo-600 text-white">New Task</button>
            <button onClick={() => { localStorage.removeItem('kanban.tasks.v1'); location.reload(); }} className="px-3 py-1 rounded border">Reset</button>
          </div>
        </header>


        <DndContext sensors={sensors} onDragEnd={onDragEnd}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {columns.map(col => {
              const tasks = col.taskIds.map(id => ({ id, ...data.tasks[id], status: col.id })).filter(Boolean)
              return (
                <Column
                  key={col.id}
                  column={col}
                  tasks={tasks}
                  onAdd={() => setShowNewForColumn(col.id)}
                  onOpenTask={(task) => setActiveTaskId(task.id)}
                  onEditTask={(task) => setEditingTaskId(task.id)}
                  onDeleteTask={(task) => handleDelete(task.id)}
                />
              )
            })}
          </div>
        </DndContext>
        {/* New Task Modal */}
        {showNewForColumn && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="bg-white rounded p-4 w-full max-w-md">
              <h3 className="text-lg font-semibold">New Task</h3>
              <TaskForm initial={{ status: showNewForColumn }} onSubmit={handleAdd} onCancel={() => setShowNewForColumn(false)} />
            </div>
          </div>
        )}


        {/* Edit Task Modal */}
        {editingTaskId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="bg-white rounded p-4 w-full max-w-md">
              <h3 className="text-lg font-semibold">Edit Task</h3>
              <TaskForm initial={{ ...data.tasks[editingTaskId], status: findTaskColumn(editingTaskId) }} onSubmit={(vals) => handleEditSubmit(editingTaskId, vals)} onCancel={() => setEditingTaskId(null)} />
            </div>
          </div>
        )}


        {/* View Task Modal */}
        {activeTaskId && (
          <TaskModal open={!!activeTaskId} onClose={() => setActiveTaskId(null)} task={{ ...data.tasks[activeTaskId], status: findTaskColumn(activeTaskId) }} onSave={(vals) => {
            updateTask(activeTaskId, vals)
            const from = findTaskColumn(activeTaskId)
            if (vals.status && vals.status !== from) moveTask({ taskId: activeTaskId, fromColumnId: from, toColumnId: vals.status, index: 0 })
            setActiveTaskId(null)
          }} />
        )}
      </div>
    </div>
  )
}