import React from 'react';
import { useCartStore } from './store';

const sampleProducts = [
  { id: 1, name: 'Widget A', price: 29 },
  { id: 2, name: 'Widget B', price: 45 },
  { id: 3, name: 'Widget C', price: 12 }
]

export default function ZustandDemo() {
  const items = useCartStore(s => s.items)
  const addItem = useCartStore(s => s.addItem)
  const removeItem = useCartStore(s => s.removeItem)

  const total = items.reduce((s, i) => s + i.price, 0)

  return (
    <div>
      <h2 className="text-xl font-medium mb-3">Zustand — Simple Cart</h2>
      <div className="grid grid-cols-3 gap-3 mb-4">
        {sampleProducts.map(p => (
          <div key={p.id} className="p-3 border rounded">
            <div className="font-medium">{p.name}</div>
            <div>₹{p.price}</div>
            <button className="mt-2 px-2 py-1 bg-green-500 text-white rounded" onClick={() => addItem(p)}>Add</button>
          </div>
        ))}
      </div>

      <h3 className="text-lg font-medium">Cart</h3>
      {items.length === 0 && <div className="text-gray-500">Cart is empty</div>}
      <ul>
        {items.map(i => (
          <li key={i.id} className="flex justify-between py-2 border-b">
            <div>{i.name} — ₹{i.price}</div>
            <button className="text-red-500" onClick={() => removeItem(i.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <div className="mt-3 font-semibold">Total: ₹{total}</div>
    </div>
  )
}
