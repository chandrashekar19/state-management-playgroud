
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchTodos, addTodo, toggleTodo, removeTodo } from './todo-slice'
import { TodoItem } from '../../components/todo-item'


export default function ReduxDemo() {
  const dispatch = useDispatch()
  const { items, status } = useSelector(s => s.todos)
  const [text, setText] = useState('')

  useEffect(() => { if (status === 'idle') dispatch(fetchTodos()) }, [status, dispatch])

  function handleAdd() {
    if (!text.trim()) return
    dispatch(addTodo({ id: Date.now(), title: text.trim(), completed: false }))
    setText('')
  }

  return (
    <div>
      <h2 className="text-xl font-medium mb-3">Redux Toolkit — Todos (JSONPlaceholder)</h2>
      <div className="mb-3 flex gap-2">
        <input value={text} onChange={e => setText(e.target.value)} className="border p-2 flex-1" placeholder="New todo" />
        <button className="px-3 py-2 bg-blue-500 text-white rounded" onClick={handleAdd}>Add</button>
      </div>
      {status === 'loading' && <div>Loading...</div>}
      <ul>
        {items.map(todo => (
          <TodoItem key={todo.id} todo={todo} onToggle={() => dispatch(toggleTodo(todo.id))} onRemove={(id) => dispatch(removeTodo(id))} />
        ))}
      </ul>
    </div>
  )
}
