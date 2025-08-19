// app/page.tsx
'use client'
import { useEffect, useState } from 'react'

export default function Home() {
    const [todos, setTodos] = useState([])
    const [title, setTitle] = useState('')

    async function refresh() {
        const res = await fetch('/api/todos')
        setTodos(await res.json())
    }

    useEffect(() => { refresh() }, [])

    async function addTodo(e: React.FormEvent) {
        e.preventDefault()
        await fetch('/api/todos', { method: 'POST', body: JSON.stringify({ title }) })
        setTitle('')
        refresh()
    }

    async function toggle(id: string, done: boolean) {
        await fetch('/api/todos', { method: 'PUT', body: JSON.stringify({ id, done: !done }) })
        refresh()
    }

    async function remove(id: string) {
        await fetch('/api/todos', { method: 'DELETE', body: JSON.stringify({ id }) })
        refresh()
    }

    return (
        <main style={{ maxWidth: 720, margin: '24px auto', fontFamily: 'system-ui' }}>
            <h1>Todo CRUD</h1>
            <form onSubmit={addTodo}>
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Tambah todo" required />
                <button>Tambah</button>
            </form>
            <ul>
                {todos.map((t: any) => (
                    <li key={t.id}>
                        <label>
                            <input type="checkbox" checked={t.done} onChange={() => toggle(t.id, t.done)} />
                            {t.title}
                        </label>
                        <button onClick={() => remove(t.id)}>Hapus</button>
                    </li>
                ))}
            </ul>
        </main>
    )
}
