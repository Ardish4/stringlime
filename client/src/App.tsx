import { Route, Routes } from 'react-router'

import Hero from './pages/hero'
import Home from './pages/home'
import Login from './pages/login'
import Signup from './pages/signup'
import Error from './pages/error'
import { AuthProvider, RequireAuth } from './context/AuthContext'

export function App() {
  return (
    <div className="min-h-screen w-full bg-background">
      <AuthProvider>
        <Routes>
          <Route index element={ <Hero /> } />
          <Route path="/me" element={ <RequireAuth><Home /></RequireAuth> } />
          <Route path="/login" element={ <Login /> } />
          <Route path="/signup" element={ <Signup /> } />
          <Route path="*" element={ <Error /> } />
        </Routes>
      </AuthProvider>
    </div>
  )
}

export default App
