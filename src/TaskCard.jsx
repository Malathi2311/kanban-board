import React from 'react'


export default function TaskCard({ task, onOpen, onEdit, onDelete }) {
    return (
        <div className="bg-white rounded-md shadow p-3 mb-3 cursor-pointer hover:shadow-md">
            <div className="flex justify-between items-start gap-2">
                <div>
                    <h4 className="font-semibold">{task.title}</h4>
                    <p className="text-sm text-slate-500 mt-1 truncate">{task.description}</p>
                </div>
                <div className="text-xs text-slate-400">{task.priority}</div>
            </div>


            <div className="flex items-center gap-2 mt-3">
                {task.tags?.slice(0, 3).map(t => (
                    <span key={t} className="text-xs px-2 py-1 bg-slate-100 rounded">{t}</span>
                ))}
            </div>


            <div className="flex gap-2 mt-3">
                <button onClick={(e) => { e.stopPropagation(); onOpen(); }} className="text-sm text-indigo-600">View</button>
                <button onClick={(e) => { e.stopPropagation(); onEdit(); }} className="text-sm text-slate-600">Edit</button>
                <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="text-sm text-red-500">Delete</button>
            </div>
        </div>
    )
}