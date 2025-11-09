import { useState } from 'react'

import './style-accueil4.css'

const Accueil4Page = () => {
  const [isLoaded, setIsLoaded] = useState(false)
  const accentSrc = encodeURI('/canopee4/index.html')
  const fallbackSrc = '/canopee4/index.html'
  const [iframeSrc, setIframeSrc] = useState(accentSrc)
  const [colorTheme, setColorTheme] = useState<'vert' | 'ambre' | 'nocturne'>('vert')

  return (
    <div className="accueil4-shell" data-theme={colorTheme}>
      {!isLoaded && <div className="accueil4-loader">Chargement de Canopée 4…</div>}
      <iframe
        src={iframeSrc}
        title="Canopée Bougie — Maquette 4"
        className="accueil4-frame"
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        onError={() => {
          if (iframeSrc !== fallbackSrc) {
            setIframeSrc(fallbackSrc)
          }
        }}
      />
      <div className="theme-switcher">
        <button
          type="button"
          className={`theme-btn ${colorTheme === 'vert' ? 'active' : ''}`}
          onClick={() => setColorTheme('vert')}
          aria-label="Thème Sapin"
          title="Thème Sapin"
        >
          <span className="theme-color" style={{ background: 'linear-gradient(135deg, #6a8c6b, #2f5231)' }}></span>
        </button>
        <button
          type="button"
          className={`theme-btn ${colorTheme === 'ambre' ? 'active' : ''}`}
          onClick={() => setColorTheme('ambre')}
          aria-label="Thème Ambre"
          title="Thème Ambre"
        >
          <span className="theme-color" style={{ background: 'linear-gradient(135deg, #f3c892, #c17834)' }}></span>
        </button>
        <button
          type="button"
          className={`theme-btn ${colorTheme === 'nocturne' ? 'active' : ''}`}
          onClick={() => setColorTheme('nocturne')}
          aria-label="Thème Nocturne"
          title="Thème Nocturne"
        >
          <span className="theme-color" style={{ background: 'linear-gradient(135deg, #1f2a37, #4c647d)' }}></span>
        </button>
      </div>

      <div className="page-switcher">
        <a href="/accueil1" className="page-btn" title="Accueil 1">1</a>
        <a href="/accueil2" className="page-btn" title="Accueil 2">2</a>
        <a href="/accueil3" className="page-btn" title="Accueil 3">3</a>
        <a href="/accueil4" className="page-btn active" title="Accueil 4">4</a>
      </div>
    </div>
  )
}

export default Accueil4Page
