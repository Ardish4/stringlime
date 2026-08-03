import { Route, Routes } from 'react-router'

import Hero from './pages/Hero'
import Home from './pages/Home'

export function App() {
  return (
    <div className="typeset typeset-docs max-w-[42em]">
      <Routes>
        <Route index element={ <Hero /> } />
        <Route path="/@me" element={ <Home /> } />
      </Routes>
    </div>
  )
}

export default App
