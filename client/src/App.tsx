import { Route, Routes } from 'react-router'

import Hero from './pages/hero'
import Home from './pages/home'

export function App() {
  return (
    <div className="min-h-screen w-full bg-background">
      <Routes>
        <Route index element={ <Hero /> } />
        <Route path="/@me" element={ <Home /> } />
      </Routes>
    </div>
  )
}

export default App
