import { useEffect, useState } from 'react'
import { checkHealth } from '../api/client'

export const useHealthCheck = () => {
  const [health, setHealth] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const checkServerHealth = async () => {
      try {
        const data = await checkHealth()
        setHealth(data)
        setError(null)
      } catch (err) {
        setError(err.message)
        setHealth(null)
      } finally {
        setLoading(false)
      }
    }

    checkServerHealth()
  }, [])

  return { health, loading, error }
}
