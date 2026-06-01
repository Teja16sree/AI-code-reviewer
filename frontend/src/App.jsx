import React, { useState, useEffect } from 'react'
import Login from './components/Login.jsx'
import Dashboard from './components/Dashboard.jsx'

export default function App() {
  const [user, setUser] = useState(null)
  const [theme, setTheme] = useState('dark') // Default to premium dark theme

  // Check storage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('reviewer_user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (e) {
        localStorage.removeItem('reviewer_user')
      }
    }

    const storedTheme = localStorage.getItem('reviewer_theme')
    if (storedTheme) {
      setTheme(storedTheme)
    }
  }, [])

  // Apply theme to document documentElement
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('reviewer_theme', theme)
  }, [theme])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('reviewer_user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('reviewer_user')
  }

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <>
      {!user ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Dashboard
          user={user}
          onLogout={handleLogout}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      )}
    </>
  )
}
