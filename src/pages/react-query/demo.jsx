// src/pages/query-demo.jsx
import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { TodoItem } from '../../components/todo-item'


async function fetchTodos() {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
  return res.json()
}

export const  QueryDemo = () => {
  const { data, error, isLoading, isError, refetch } = useQuery({
    queryKey: ['todos'],
    queryFn: fetchTodos,
    staleTime: 1000 * 60 * 2
  })

  if (isLoading) return <div>Loading...</div>
  if (isError) return <div>Error: {error.message}</div>

  return (
    <div>
      <h2 className="text-xl font-medium mb-3">TanStack Query — Server State (Todos)</h2>
      <button
        className="mb-3 px-3 py-1 bg-indigo-500 text-white rounded"
        onClick={() => refetch()}
      >
        Refetch
      </button>
      <ul>
        {data.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={() =>
              alert('This demo is read-only — use mutations for updates')
            }
          />
        ))}
      </ul>
    </div>
  )
}
