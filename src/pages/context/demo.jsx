import React, {  useContext  } from 'react'
import { ThemeContext } from './theme-context'


export const  ContextDemo = () =>  {
  const { dark, toggle } = useContext(ThemeContext)
  return (
    <div>
      <h2 className="text-xl font-medium mb-3">Context API — Theme Provider</h2>
      <div className="flex items-center gap-3">
        <div>Current theme: <strong>{dark ? 'Dark' : 'Light'}</strong></div>
        <button onClick={toggle} className="px-3 py-1 bg-gray-200 rounded">Toggle</button>
      </div>
    </div>
  )
}