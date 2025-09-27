import React, { useState } from 'react'


export default function TaskForm({ initial = {}, onSubmit, onCancel }) {
    const [title, setTitle] = useState(initial.title || '')
    const [description, setDescription] = useState(initial.description || '')
    const [status, setStatus] = useState(initial.status || 'todo')
    const [priority, setPriority] = useState(initial.priority || 'medium')
    const [tags, setTags] = useState((initial.tags || []).join(','))


    function submit(e) {
        e.preventDefault()
        onSubmit({ title: title.trim(), description: description.trim(), status, priority, tags: tags.split(',').map(s => s.trim()).filter(Boolean) })
    }


    return (
        <form onSubmit={submit} className="space-y-3">
            <div>
                <label className="block text-sm">Title</label>
                <input required value={title} onChange={e => setTitle(e.target.value)} className="mt-1 block w-full rounded border p-2" />
            </div>
            <div>
                <label className="block text-sm">Description</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} className="mt-1 block w-full rounded border p-2" />
            </div>
            <div className="grid grid-cols-2 gap-2">
                <div>
                    <label className="block text-sm">Status</label>
                    <select value={status} onChange={e => setStatus(e.target.value)} className="mt-1 block w-full rounded border p-2">
                        <option value="todo">To Do</option>
                        <option value="inprogress">In Progress</option>
                        <option value="done">Done</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm">Priority</label>
                    <select value={priority} onChange={e => setPriority(e.target.value)} className="mt-1 block w-full rounded border p-2">
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>
            </div>


            <div>
                <label className="block text-sm">Tags (comma separated)</label>
                <input value={tags} onChange={e => setTags(e.target.value)} className="mt-1 block w-full rounded border p-2" />
            </div>


            <div className="flex gap-2 justify-end">
                <button type="button" onClick={onCancel} className="px-3 py-1 rounded border">Cancel</button>
                <button type="submit" className="px-3 py-1 rounded bg-indigo-600 text-white">Save</button>
            </div>
        </form>
    )
}