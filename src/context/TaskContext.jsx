import React, { createContext, useContext, useEffect, useState } from 'react'
import { nanoid } from 'nanoid'


const STORAGE_KEY = 'kanban.tasks.v1'


const defaultData = {
    tasks: {},
    columns: {
        todo: { id: 'todo', title: 'To Do', taskIds: [] },
        inprogress: { id: 'inprogress', title: 'In Progress', taskIds: [] },
        done: { id: 'done', title: 'Done', taskIds: [] },
    }
}
const TaskContext = createContext(null)
export function useTasks() { return useContext(TaskContext) }


export function TaskProvider({ children }) {
    const [data, setData] = useState(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY)
            if (raw) return JSON.parse(raw)
        } catch (e) {
            // ignore
        }
        return defaultData
    })


    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    }, [data])

    function addTask({ title, description = '', status = 'todo', tags = [], priority = 'medium' }) {
        const id = nanoid()
        const newTask = { id, title, description, tags, priority }
        setData(prev => {
            const tasks = { ...prev.tasks, [id]: newTask }
            const columns = { ...prev.columns }
            columns[status] = { ...columns[status], taskIds: [id, ...columns[status].taskIds] }
            return { tasks, columns }
        })
        return id
    }

    function updateTask(id, patch) {
        setData(prev => ({
            ...prev,
            tasks: { ...prev.tasks, [id]: { ...prev.tasks[id], ...patch } }
        }))
    }


    function deleteTask(id) {
        setData(prev => {
            const tasks = { ...prev.tasks }
            delete tasks[id]
            const columns = Object.fromEntries(
                Object.entries(prev.columns).map(([colId, col]) => [colId, { ...col, taskIds: col.taskIds.filter(tid => tid !== id) }])
            )
            return { tasks, columns }
        })
    }

    function moveTask({ taskId, fromColumnId, toColumnId, index = 0 }) {
        setData(prev => {
            const columns = { ...prev.columns }
            const fromCol = columns[fromColumnId]
            const toCol = columns[toColumnId]
            // remove from source
            const newFromIds = fromCol.taskIds.filter(id => id !== taskId)
            // insert into destination at index
            const newToIds = [...toCol.taskIds]
            newToIds.splice(index, 0, taskId)
            return {
                ...prev,
                columns: {
                    ...columns,
                    [fromColumnId]: { ...fromCol, taskIds: newFromIds },
                    [toColumnId]: { ...toCol, taskIds: newToIds }
                }
            }
        })
    }
    return (
        <TaskContext.Provider value={{ data, addTask, updateTask, deleteTask, moveTask }}>
            {children}
        </TaskContext.Provider>
    )
}