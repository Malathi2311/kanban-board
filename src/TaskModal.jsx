import React from 'react'
import TaskForm from './TaskForm'


export default function TaskModal({ open, onClose, task, onSave }) {
    if (!open) return null
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="bg-white w-full max-w-2xl rounded p-4">
                <h3 className="text-lg font-semibold">Task Details</h3>
                <div className="mt-3">
                    <TaskForm initial={{ ...task, status: task?.status }} onSubmit={(vals) => { onSave(vals) }} onCancel={onClose} />
                </div>
                <div className="mt-3 text-right">
                    <button onClick={onClose} className="text-sm text-slate-600">Close</button>
                </div>
            </div>
        </div>
    )
}