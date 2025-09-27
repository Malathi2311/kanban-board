import React from 'react'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useDroppable } from '@dnd-kit/core'
import DraggableTask from './DraggableTask'


export default function Column({ column, tasks, onAdd, onOpenTask, onEditTask, onDeleteTask }) {
    const { setNodeRef } = useDroppable({ id: column.id })


    return (
        <div ref={setNodeRef} className="bg-slate-100 rounded p-4 flex flex-col max-h-[70vh] overflow-auto">
            <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">{column.title} <span className="text-sm text-slate-500">({tasks.length})</span></h3>
                <button onClick={onAdd} className="text-sm text-indigo-600">+ Add</button>
            </div>


            <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-2">
                    {tasks.map(t => (
                        <DraggableTask key={t.id} id={t.id} task={t} onOpen={() => onOpenTask(t)} onEdit={() => onEditTask(t)} onDelete={() => onDeleteTask(t)} />
                    ))}
                </div>
            </SortableContext>
        </div>
    )
}