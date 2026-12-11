import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

// Scrolls to a section on the home page. From any other page it first navigates home.
export default function useGoTo() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return useCallback(
    (id) => {
      if (pathname === '/') {
        if (id === 'top') window.scrollTo({ top: 0, behavior: 'smooth' })
        else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        navigate('/', { state: { scrollTo: id } })
      }
    },
    [navigate, pathname],
  )
}
