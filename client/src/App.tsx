import { Route, Routes } from 'react-router'

import Hero from './pages/hero'
import Home from './pages/home'
import Login from './pages/login'
import Signup from './pages/signup'
import Error from './pages/error'

export function App() {
  return (
    <div className="min-h-screen w-full bg-background">
      <Routes>
        <Route index element={ <Hero /> } />
        <Route path="/@me" element={ <Home /> } />
        <Route path="/login" element={ <Login /> } />
        <Route path="/signup" element={ <Signup /> } />
        <Route path="*" element={ <Error /> } />
      </Routes>
    </div>
  )
}

export default App
