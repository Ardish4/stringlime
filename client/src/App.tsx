import { Route, Routes } from 'react-router'

import Hero from './pages/Hero'

export function App() {
  return (
    <Routes>
      <Route path="/" element={ <Hero /> } />
    </Routes>
  )
}

export default App
