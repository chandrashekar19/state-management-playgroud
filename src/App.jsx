
import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import ReduxDemo from './pages/redux/redux-demo';
import ZustandDemo from './pages/zustand/demo';
import { QueryDemo } from './pages/react-query/demo';
import { ContextDemo } from './pages/context/demo';
import { ThemeProvider } from './pages/context/theme-provider';



const App = () =>  {
  return (
    <ThemeProvider>
      <div className="min-h-screen p-6">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold">State Management Playground</h1>
          <nav className="mt-3 flex gap-3">
            <Link className="px-3 py-1 bg-white rounded shadow" to="/redux">Redux Toolkit</Link>
            <Link className="px-3 py-1 bg-white rounded shadow" to="/zustand">Zustand</Link>
            <Link className="px-3 py-1 bg-white rounded shadow" to="/query">TanStack Query</Link>
            <Link className="px-3 py-1 bg-white rounded shadow" to="/context">Context API</Link>
          </nav>
        </header>

        <main className="bg-white p-6 rounded shadow">
          <Routes>
            <Route path="/redux" element={<ReduxDemo />} />
            <Route path="/zustand" element={<ZustandDemo />} />
            <Route path="/query" element={<QueryDemo />} />
            <Route path="/context" element={<ContextDemo />} />
            <Route path="/" element={<div>Select a demo from above.</div>} />
          </Routes>
        </main>
      </div>
    </ThemeProvider>
  )
}

export default App;