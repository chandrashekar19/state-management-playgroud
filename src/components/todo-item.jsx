import React from 'react'
export const TodoItem = ({ todo, onToggle, onRemove }) => {
  return (
    <li className="flex items-center justify-between py-2 border-b">
      <label className={"flex items-center gap-3"}>
        <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} />
        <span className={todo.completed ? 'line-through text-gray-400' : ''}>{todo.title}</span>
      </label>
      {onRemove && (
        <button className="text-sm text-red-500" onClick={() => onRemove(todo.id)}>Remove</button>
      )}
    </li>
  )
}
