import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import ProjectPage from './pages/ProjectPage.jsx'
import Navbar from './components/Navbar.jsx'
import usePop from './hooks/usePop.js'

export default function App() {
  const { pathname } = useLocation()
  usePop()

  // Jump to the top when opening a project page.
  useEffect(() => {
    if (pathname.startsWith('/project/')) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:slug" element={<ProjectPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  )
}
