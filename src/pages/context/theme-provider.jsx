import React, {   useState } from 'react'
import { ThemeContext } from './theme-context'


export const ThemeProvider = ({ children })  => {
  const [dark, setDark] = useState(false)
  const toggle = () => setDark(d => !d)
  return (
    <ThemeContext.Provider value={{ dark, toggle }}>
      <div className={dark ? 'bg-gray-900 text-white min-h-screen' : ''}>{children}</div>
    </ThemeContext.Provider>
  )
}