import React, { createContext, useContext, useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router'

type AuthContextType = {
  isAuthenticated: boolean
  login: (token: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    // Initialize from localStorage token presence. Adjust key if your app uses a different storage key.
    try {
      return Boolean(localStorage.getItem('token'))
    } catch (e) {
      return false
    }
  })

  useEffect(() => {
    // Keep state in sync when other tabs change the token
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'token') {
        setIsAuthenticated(Boolean(e.newValue))
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const login = (token: string) => {
    try {
      localStorage.setItem('token', token)
    } catch (e) {
      // ignore
    }
    setIsAuthenticated(true)
  }

  const logout = () => {
    try {
      localStorage.removeItem('token')
    } catch (e) {
      // ignore
    }
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}

export const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const auth = useAuth()
  const location = useLocation()

  if (!auth.isAuthenticated) {
    // Redirect to /login preserving the attempted location in state
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return <>{children}</>
}
