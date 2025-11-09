import { useEffect, useState } from 'react'

import './style.css'
import Accueil1Page from './Accueil1Page'
import Accueil2Page from './Accueil2Page'
import Accueil3Page from './Accueil3Page'
import Accueil4Page from './Accueil4Page'

export default function App() {
  const [pathname, setPathname] = useState(typeof window !== 'undefined' ? window.location.pathname : '/')

  useEffect(() => {
    // Écouter les changements d'URL
    const handlePopState = () => {
      setPathname(window.location.pathname)
    }

    // Écouter aussi les clics pour changer de page
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const link = target.closest('a') as HTMLAnchorElement
      if (link && link.href && !link.target) {
        const url = new URL(link.href)
        if (url.pathname.startsWith('/accueil')) {
          setPathname(url.pathname)
        }
      }
    }

    window.addEventListener('popstate', handlePopState)
    window.addEventListener('click', handleClick)
    
    return () => {
      window.removeEventListener('popstate', handlePopState)
      window.removeEventListener('click', handleClick)
    }
  }, [])

  const getCurrentPage = () => {
    const normalizedPath = pathname.toLowerCase()
    if (normalizedPath.startsWith('/accueil1')) return '1'
    if (normalizedPath.startsWith('/accueil3')) return '3'
    if (normalizedPath.startsWith('/accueil4')) return '4'
    return '2'
  }

  const handlePageChange = (page: string) => {
    setPathname(`/accueil${page}`)
  }

  // Forcer un re-render quand pathname change
  const renderPage = () => {
    const normalizedPath = pathname.toLowerCase()

    if (normalizedPath === '/' || normalizedPath === '/index.html') {
      return <Accueil2Page key="accueil2-home" />
    }

    if (normalizedPath.startsWith('/accueil1')) {
      return <Accueil1Page key="accueil1" />
    }
    if (normalizedPath.startsWith('/accueil2')) {
      return <Accueil2Page key="accueil2" />
    }
    if (normalizedPath.startsWith('/accueil3')) {
      return <Accueil3Page key="accueil3" />
    }
    if (normalizedPath.startsWith('/accueil4')) {
      return <Accueil4Page key="accueil4" />
    }
    return <Accueil2Page key="accueil2-fallback" />
  }

  const currentPage = getCurrentPage()

  return (
    <>
      {renderPage()}
      <div className="page-switcher">
        {['1', '2', '3', '4'].map((page) => (
          <button
            key={page}
            type="button"
            className={`page-btn ${currentPage === page ? 'active' : ''}`}
            onClick={() => handlePageChange(page)}
            aria-label={`Aller à accueil ${page}`}
            title={`Accueil ${page}`}
          >
            {page}
          </button>
        ))}
      </div>
    </>
  )
}

