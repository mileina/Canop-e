import { useState, useEffect, useRef } from 'react'

import './style-canopee.css'

type HeroSlide = {
  id: string
  image: string
  eyebrow: string
  title: string
  description: string
  linkLabel: string
}

type EssentialProduct = {
  id: string
  column: 'left' | 'right'
  image: string
  title: string
  description: string
  tag?: string
  tagTone?: 'sage' | 'terracotta' | 'sand'
  featured?: boolean
}

const heroSlides: HeroSlide[] = [
  {
    id: 'collection-classique',
    image: new URL('./assets/accueil2/header/1.jpg', import.meta.url).href,
    eyebrow: 'COLLECTION CLASSIQUE',
    title: 'L\'ARTISANAT À LA LUMIÈRE',
    description:
      'Nos parfums intemporels inspirés de la nature française, dans des contenants élégants et épurés.',
    linkLabel: 'Découvrir',
  },
  {
    id: 'collection-botanique',
    image: new URL('./assets/accueil2/header/2.jpg', import.meta.url).href,
    eyebrow: 'COLLECTION BOTANIQUE',
    title: 'FLEURS SÉCHÉES',
    description:
      'Des bougies ornées de fleurs séchées et herbes aromatiques pour une expérience sensorielle unique.',
    linkLabel: 'Découvrir',
  },
  {
    id: 'collection-luxe',
    image: new URL('./assets/accueil2/header/3.jpg', import.meta.url).href,
    eyebrow: 'COLLECTION LUXE',
    title: 'CIRE VÉGÉTALE PURE',
    description:
      'Nos pièces exceptionnelles en cire végétale pure, alliant puissance aromatique et design sophistiqué.',
    linkLabel: 'Découvrir',
  },
]

const essentialProducts: EssentialProduct[] = [
  {
    id: 'contour-yeux',
    column: 'left',
    image: new URL('./assets/accueil2/boutique/1.jpg', import.meta.url).href,
    title: 'BOUGIE CITRONNELLE',
    description:
      'Une fragrance fraîche et naturelle pour illuminer votre intérieur avec légèreté.',
    tag: 'NOUVEAU',
    tagTone: 'sage',
    featured: true,
  },
  {
    id: 'huile-visage',
    column: 'left',
    image: new URL('./assets/accueil2/boutique/2.jpg', import.meta.url).href,
    title: 'BOUGIE BOIS DE FEU',
    description: 'Un parfum chaud et réconfortant pour les soirées d\'automne et d\'hiver.',
    tag: 'BEST SELLER',
    tagTone: 'sand',
  },
  {
    id: 'masque-gommant',
    column: 'right',
    image: new URL('./assets/accueil2/boutique/3.jpg', import.meta.url).href,
    title: 'BOUGIE ÉPICÉA',
    description: 'L\'essence pure de la forêt française, pour une atmosphère naturelle et apaisante.',
    tag: 'ARTISANAL',
    tagTone: 'terracotta',
  },
  {
    id: 'minaudiere',
    column: 'right',
    image: new URL('./assets/accueil2/boutique/4.jpg', import.meta.url).href,
    title: 'SÉLECTION 3 AMBRE APOTHICAIRE',
    description: 'Trois bougies sélectionnées pour créer une ambiance sophistiquée et naturelle.',
    tag: 'COFFRET CADEAU',
    tagTone: 'sage',
  },
]


const Accueil2Page = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [colorTheme, setColorTheme] = useState<'sapin' | 'argile' | 'bordeaux'>('sapin')
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-canopee-theme', colorTheme)
    }
  }, [colorTheme])

  const handlePrevious = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setActiveIndex((current) => (current === 0 ? heroSlides.length - 1 : current - 1))
    setTimeout(() => setIsTransitioning(false), 10)
  }

  const handleNext = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setActiveIndex((current) => (current === heroSlides.length - 1 ? 0 : current + 1))
    setTimeout(() => setIsTransitioning(false), 10)
  }

  const handleDotClick = (index: number) => {
    if (isTransitioning || index === activeIndex) return
    setIsTransitioning(true)
    setActiveIndex(index)
    setTimeout(() => setIsTransitioning(false), 10)
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target as HTMLElement
          if (entry.isIntersecting) {
            target.classList.add('is-visible')
            console.log('Added is-visible to', target)
          } else {
            target.classList.remove('is-visible')
            console.log('Removed is-visible from', target)
          }
        })
      },
      { threshold: 0.1 }
    )

    if (gridRef.current) {
      const items = gridRef.current.querySelectorAll('.canopee-essential-item')
      items.forEach((item) => {
        observer.observe(item)
      })
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current === heroSlides.length - 1 ? 0 : current + 1))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false)
      }
    }

    if (isSearchOpen) {
      window.addEventListener('keydown', handleKeyDown)
      return () => window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isSearchOpen])

  const activeSlide = heroSlides[activeIndex]

  return (
    <div className="canopee-page">
      <header className="canopee-header">
        <div className="canopee-topbar">
          <div className="canopee-topbar-left">
            <button type="button" className="canopee-lang">
              <span>FR</span>
              <svg aria-hidden="true" viewBox="0 0 10 6">
                <path d="M1 1.5 5 5l4-3.5" />
              </svg>
            </button>
            <a href="#stores" className="canopee-top-link">
              Livraison offerte dès 75€ !
            </a>
          </div>
          <div className="canopee-topbar-right">
            <button type="button" className="canopee-search" onClick={() => setIsSearchOpen(true)}>
              <i className="fas fa-search"></i>
              <span>Rechercher</span>
            </button>
            <nav className="canopee-utility">
              <a href="#journal">Inscription</a>
              <a href="#account">Connexion</a>
            </nav>
            <button type="button" className="canopee-cart" aria-label="Voir le panier">
              <i className="fas fa-shopping-cart"></i>
              <span>0</span>
            </button>
          </div>
        </div>
        <div className="canopee-logo">
          <h1>CANOPÉE BOUGIE</h1>
          <p>L&apos;artisanat à la lumière</p>
        </div>
        <nav className="canopee-main-nav" aria-label="Navigation principale">
          <a href="#histoire">Notre histoire</a>
          <a href="#collections">Nos Collections</a>
          <a href="#valeurs">Nos Valeurs</a>
        </nav>
      </header>

      <main className="canopee-main">
        <section className="canopee-hero" aria-labelledby="hero-title">
          <div className={`canopee-hero-frame ${isTransitioning ? 'is-transitioning' : ''}`}>
            <button
              type="button"
              className="canopee-hero-arrow is-previous"
              onClick={handlePrevious}
              aria-label="Voir le visuel précédent"
              disabled={isTransitioning}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="m15.5 4-7 8 7 8" />
              </svg>
            </button>
            <img src={activeSlide.image} alt={activeSlide.title} key={activeIndex} />
            <button
              type="button"
              className="canopee-hero-arrow is-next"
              onClick={handleNext}
              aria-label="Voir le visuel suivant"
              disabled={isTransitioning}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="m8.5 4 7 8-7 8" />
              </svg>
            </button>
            <article className="canopee-hero-card" key={`card-${activeIndex}`}>
              <p className="canopee-hero-eyebrow">{activeSlide.eyebrow}</p>
              <h2 id="hero-title">{activeSlide.title}</h2>
              <p className="canopee-hero-text">{activeSlide.description}</p>
              <a href="#more" className="canopee-hero-link">
                {activeSlide.linkLabel}
              </a>
            </article>
          </div>
          <div className="canopee-hero-dots" role="tablist" aria-label="Sélection des visuels">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                className={`canopee-dot ${index === activeIndex ? 'is-active' : ''}`}
                aria-label={`Afficher ${slide.title}`}
                aria-selected={index === activeIndex}
                role="tab"
                onClick={() => handleDotClick(index)}
              />
            ))}
          </div>
        </section>

        <section className="canopee-essentials" aria-labelledby="essentials-title">
          <div className="canopee-essentials-header">
            <h2 id="essentials-title">NOS CRÉATIONS ARTISANALES</h2>
            <p className="canopee-essentials-intro-text">
              Découvrez notre sélection de bougies fabriquées artisanalement en France. Chaque bougie est créée avec soin en cire végétale naturelle, pour vous offrir une ambiance chaleureuse et une expérience sensorielle unique.
            </p>
          </div>
          <div className="canopee-essentials-grid" ref={gridRef}>
            {essentialProducts.map((product) => (
              <article key={product.id} className="canopee-essential-item">
                <div className="canopee-essential-image">
                  <img src={product.image} alt={product.title} loading="lazy" />
                  {product.tag ? (
                    <span className={`canopee-essential-tag ${product.tagTone ? `is-${product.tagTone}` : ''}`}>
                      {product.tag}
                    </span>
                  ) : null}
                </div>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="canopee-about">
          <div className="canopee-about-content">
            <p className="canopee-about-eyebrow">NOS VALEURS</p>
            <h2 className="canopee-about-title">UNE PASSION FAMILIALE</h2>
            <p className="canopee-about-text">
              Bougies artisanales françaises en cire végétale, créées avec amour par une famille passionnée par l'artisanat et la qualité.
            </p>
            <a href="#more" className="canopee-about-link">Découvrir la boutique</a>
          </div>
          <div className="canopee-about-image">
            <img src={new URL('./assets/accueil2/bg/1.jpg', import.meta.url).href} alt="Bougies Artisanales" loading="lazy" />
          </div>
          <div className="canopee-about-logo">
            <img src="/background/1.png" alt="Logo Canopée Bougie" loading="lazy" />
          </div>
        </section>

        <section className="canopee-cta-section">
          <div className="canopee-cta-container">
            <div className="canopee-journal">
              <p className="canopee-cta-eyebrow">NOS VALEURS</p>
              <h3 className="canopee-cta-title">Naturel & Artisanal</h3>
              <a href="#journal" className="canopee-cta-button">En savoir plus</a>
            </div>
            <div className="canopee-newsletter">
              <p className="canopee-cta-eyebrow">NEWSLETTER</p>
              <h3 className="canopee-cta-title">Chroniques beauté</h3>
              <form className="canopee-newsletter-form">
                <input type="email" placeholder="Entrez votre e-mail" required />
                <button type="submit">S'abonner</button>
              </form>
              <label className="canopee-newsletter-checkbox">
                <input type="checkbox" />
                J'accepte de recevoir les mails de la part d'océopin
              </label>
            </div>
          </div>
        </section>

        <section className="canopee-instagram">
          <div className="canopee-instagram-grid">
            <a href="#instagram" className="canopee-instagram-item">
              <img src={new URL('./assets/instagram/3.jpg', import.meta.url).href} alt="Instagram 1" loading="lazy" />
              <div className="canopee-instagram-overlay">
                <i className="fab fa-instagram"></i>
              </div>
            </a>
            <a href="#instagram" className="canopee-instagram-item">
              <img src={new URL('./assets/instagram/6.jpg', import.meta.url).href} alt="Instagram 2" loading="lazy" />
              <div className="canopee-instagram-overlay">
                <i className="fab fa-instagram"></i>
              </div>
            </a>
            <a href="#instagram" className="canopee-instagram-item">
              <img src={new URL('./assets/instagram/8.jpg', import.meta.url).href} alt="Instagram 3" loading="lazy" />
              <div className="canopee-instagram-overlay">
                <i className="fab fa-instagram"></i>
              </div>
            </a>
            <a href="#instagram" className="canopee-instagram-item">
              <img src={new URL('./assets/instagram/9.jfif', import.meta.url).href} alt="Instagram 4" loading="lazy" />
              <div className="canopee-instagram-overlay">
                <i className="fab fa-instagram"></i>
              </div>
            </a>
            <a href="#instagram" className="canopee-instagram-item">
              <img src={new URL('./assets/instagram/10.jpg', import.meta.url).href} alt="Instagram 5" loading="lazy" />
              <div className="canopee-instagram-overlay">
                <i className="fab fa-instagram"></i>
              </div>
            </a>
            <a href="#instagram" className="canopee-instagram-item">
              <img src={new URL('./assets/instagram/483705555_17942388362969872_5785598960048022109_n.jpeg', import.meta.url).href} alt="Instagram 6" loading="lazy" />
              <div className="canopee-instagram-overlay">
                <i className="fab fa-instagram"></i>
              </div>
            </a>
          </div>
        </section>

        <footer className="canopee-footer">
          <div className="canopee-footer-content">
            <div className="canopee-footer-column">
              <h4>DÉCOUVRIR</h4>
              <ul>
                <li><a href="#products">Nos produits</a></li>
                <li><a href="#story">Notre histoire</a></li>
                <li><a href="#journal">Le journal</a></li>
                <li><a href="#contact">Nous contacter</a></li>
              </ul>
            </div>
            <div className="canopee-footer-column">
              <h4>INFORMATIONS</h4>
              <ul>
                <li><a href="#mentions">Mentions légales</a></li>
                <li><a href="#privacy">Politique de confidentialité</a></li>
                <li><a href="#cgv">Conditions générales</a></li>
                <li><a href="#shipping">Livraisons</a></li>
              </ul>
            </div>
            <div className="canopee-footer-column">
              <h4>NOUS SUIVRE</h4>
              <div className="canopee-footer-social">
                <a href="#instagram" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                <a href="#facebook" aria-label="Facebook"><i className="fab fa-facebook"></i></a>
                <a href="#pinterest" aria-label="Pinterest"><i className="fab fa-pinterest"></i></a>
                <a href="#twitter" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              </div>
            </div>
            <div className="canopee-footer-column">
              <h4>CONTACT</h4>
              <p>Email: <a href="mailto:contact@canopee-bougie.fr">contact@canopee-bougie.fr</a></p>
              <p>Tél: +33 (0)X XX XX XX XX</p>
              <p>Bougies artisanales françaises en cire végétale</p>
            </div>
          </div>
          <div className="canopee-footer-bottom">
            <p>&copy; 2024 Canopée Bougie. Tous droits réservés. | <a href="#mentions">Mentions légales</a> | <a href="#cgv">CGV</a></p>
          </div>
        </footer>
      </main>

      {isSearchOpen && (
        <div className="canopee-search-overlay" onClick={() => setIsSearchOpen(false)}>
          <div className="canopee-search-modal" onClick={(e) => e.stopPropagation()}>
            <button 
              type="button" 
              className="canopee-search-close"
              onClick={() => setIsSearchOpen(false)}
              aria-label="Fermer la recherche"
            >
              <i className="fas fa-times"></i>
            </button>
            <h2 className="canopee-search-title">Rechercher</h2>
            <input 
              type="text" 
              className="canopee-search-input"
              placeholder="Cherchez une bougie, une collection..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            <div className="canopee-search-results">
              {searchQuery ? (
                <p>Résultats pour : <strong>{searchQuery}</strong></p>
              ) : (
                <p>Entrez un terme pour rechercher...</p>
              )}
            </div>
          </div>
        </div>
      )}
      <div className="theme-switcher">
        <button
          type="button"
          className={`theme-btn theme-btn--sapin ${colorTheme === 'sapin' ? 'active' : ''}`}
          onClick={() => setColorTheme('sapin')}
          aria-label="Th�me Vert Sapin"
          title="Th�me Vert Sapin"
        >
          <span className="theme-color" style={{ background: '#2d5016' }}></span>
        </button>
        <button
          type="button"
          className={`theme-btn ${colorTheme === 'argile' ? 'active' : ''}`}
          onClick={() => setColorTheme('argile')}
          aria-label="Th�me Argile"
          title="Th�me Argile"
        >
          <span className="theme-color" style={{ background: '#c57a4a' }}></span>
        </button>
        <button
          type="button"
          className={`theme-btn ${colorTheme === 'bordeaux' ? 'active' : ''}`}
          onClick={() => setColorTheme('bordeaux')}
          aria-label="Th�me Bordeaux"
          title="Th�me Bordeaux"
        >
          <span className="theme-color" style={{ background: '#6b2c3e' }}></span>
        </button>
      </div>

      <div className="page-switcher">
        <a href="/accueil1" className="page-btn" title="Accueil 1">1</a>
        <a href="/accueil2" className="page-btn active" title="Accueil 2">2</a>
        <a href="/accueil3" className="page-btn" title="Accueil 3">3</a>
        <a href="/accueil4" className="page-btn" title="Accueil 4">4</a>
      </div>
    </div>
  )
}

export default Accueil2Page




