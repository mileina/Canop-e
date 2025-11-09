import { useCallback, useEffect, useRef, useState } from 'react'

import './style.css'

const navLinks = [
  'Notre histoire',
  'Nos Collections',
  'Nos Valeurs',
  'Contact',
]

const featureCards = [
  {
    title: 'Collection Classique',
    description: 'Nos parfums intemporels inspirés de la nature française, dans des contenants élégants et épurés.',
    price: 'À partir de 24€',
    image: new URL('./assets/image section 2/1.png', import.meta.url).href,
  },
  {
    title: 'Collection Botanique',
    description: 'Des bougies ornées de fleurs séchées et herbes aromatiques pour une expérience sensorielle unique.',
    price: 'À partir de 32€',
    image: new URL('./assets/image section 2/2.png', import.meta.url).href,
  },
  {
    title: 'Collection Luxe',
    description: 'Nos pièces exceptionnelles en cire végétale pure, alliant puissance aromatique et design sophistiqué.',
    price: 'À partir de 45€',
    image: new URL('./assets/image section 2/3.png', import.meta.url).href,
  },
]

const valuesCards = [
  {
    title: 'Naturel',
    description: 'Cire végétale 100% naturelle, sans produits chimiques, pour une combustion propre et saine',
  },
  {
    title: 'Artisanal',
    description: 'Chaque bougie est façonnée à la main avec soin, dans notre atelier familial français',
  },
  {
    title: 'Écologique',
    description: 'Des matériaux durables, des emballages recyclables, une démarche respectueuse de l\'environnement',
  },
  {
    title: 'Français',
    description: 'Conception et fabrication 100% françaises, alliant tradition et innovation',
  },
]

const bestSellers = [
  {
    name: 'Bougie Citronnelle',
    price: '24,00 EUR',
    image: new URL('./assets/section 3/1.jfif', import.meta.url).href,
  },
  {
    name: 'Bougie Bois de feu',
    price: '28,00 EUR',
    image: new URL('./assets/section 3/2.jfif', import.meta.url).href,
  },
  {
    name: 'Bougie Epicea',
    price: '26,00 EUR',
    image: new URL('./assets/section 3/3.jpg', import.meta.url).href,
  },
  {
    name: 'Selection 3 Ambre Apothicaire',
    price: '70,00 EUR',
    image: new URL('./assets/section 3/4.jpg', import.meta.url).href,
  },
  {
    name: 'Selection 3 bougies Mason Jar',
    price: '68,00 EUR',
    image: new URL('./assets/section 3/5.jpg', import.meta.url).href,
  },
  {
    name: 'Verre Ambre Lavande',
    price: '32,00 EUR',
    image: new URL('./assets/section 3/6.jpg', import.meta.url).href,
  },
  {
    name: 'Coffret decouverte x2',
    price: '40,00 EUR',
    image: new URL('./assets/section 3/7.jpg', import.meta.url).href,
  },
]

const instagramImages = [
  new URL('./assets/instagram/3.jpg', import.meta.url).href,
  new URL('./assets/instagram/6.jpg', import.meta.url).href,
  new URL('./assets/instagram/8.jpg', import.meta.url).href,
  new URL('./assets/instagram/9.jfif', import.meta.url).href,
  new URL('./assets/instagram/10.jpg', import.meta.url).href,
  new URL('./assets/instagram/483705555_17942388362969872_5785598960048022109_n.jpeg', import.meta.url).href,
  new URL('./assets/instagram/510443646_17953000775969872_1620918128525978754_n.jpeg', import.meta.url).href,
  new URL('./assets/instagram/3.jpg', import.meta.url).href,
]

const socialLinks = [
  { name: 'Facebook', href: '#facebook', icon: 'fab fa-facebook-f' },
  { name: 'Twitter', href: '#twitter', icon: 'fab fa-twitter' },
  { name: 'Instagram', href: '#instagram', icon: 'fab fa-instagram' },
  { name: 'Pinterest', href: '#pinterest', icon: 'fab fa-pinterest-p' },
]

const headerActions = [
  { label: 'Connexion', href: '#login' },
  { label: 'Inscription', href: '#signup' },
]

function Accueil1Page() {
  const productGridRef = useRef<HTMLDivElement | null>(null)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState<(typeof bestSellers)[number] | null>(null)
  const [colorTheme, setColorTheme] = useState<'terre' | 'sapin' | 'bordeaux'>('terre')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', colorTheme)
  }, [colorTheme])

  const updateScrollButtons = useCallback(() => {
    const container = productGridRef.current
    if (!container) {
      setCanScrollPrev(false)
      setCanScrollNext(false)
      return
    }

    const { scrollLeft, scrollWidth, clientWidth } = container
    const maxScrollLeft = scrollWidth - clientWidth
    const clampedScrollLeft = Math.max(0, Math.min(scrollLeft, maxScrollLeft))

    setCanScrollPrev(clampedScrollLeft > 4)
    setCanScrollNext(clampedScrollLeft < maxScrollLeft - 4)
  }, [])

  const scrollProducts = (direction: 'next' | 'prev') => {
    const container = productGridRef.current
    if (!container) {
      return
    }

    const firstCard = container.querySelector<HTMLDivElement>('.product-card')
    const computedStyle = window.getComputedStyle(container)
    const gapValue = computedStyle.columnGap || computedStyle.gap || '0'
    const gap = Number.parseFloat(gapValue) || 0
    const cardWidth = firstCard?.offsetWidth ?? container.clientWidth / 2
    const scrollAmount = cardWidth + gap
    const { scrollLeft, scrollWidth, clientWidth } = container
    const maxScrollLeft = Math.max(0, scrollWidth - clientWidth)
    const targetScrollLeft =
      direction === 'next'
        ? Math.min(scrollLeft + scrollAmount, maxScrollLeft)
        : Math.max(scrollLeft - scrollAmount, 0)

    container.scrollTo({
      left: targetScrollLeft,
      behavior: 'smooth',
    })

    updateScrollButtons()
    window.setTimeout(updateScrollButtons, 360)
  }

  const showPreviousProducts = () => {
    scrollProducts('prev')
  }

  const showNextProducts = () => {
    scrollProducts('next')
  }

  const openQuickView = (product: (typeof bestSellers)[number]) => {
    setQuickViewProduct(product)
  }

  const closeQuickView = () => {
    setQuickViewProduct(null)
  }

  useEffect(() => {
    const container = productGridRef.current
    if (!container) {
      return
    }

    updateScrollButtons()

    container.addEventListener('scroll', updateScrollButtons, { passive: true })
    window.addEventListener('resize', updateScrollButtons)

    return () => {
      container.removeEventListener('scroll', updateScrollButtons)
      window.removeEventListener('resize', updateScrollButtons)
    }
  }, [updateScrollButtons])

  useEffect(() => {
    if (!quickViewProduct) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeQuickView()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [quickViewProduct])

  return (
    <div className="page">
      <header className="site-header">
        <div className="header-top" style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
          <div className="social-links" style={{ paddingLeft: '1.5rem' }}>
            {socialLinks.map((link) => (
              <a key={link.name} href={link.href} aria-label={link.name}>
                <i className={link.icon} aria-hidden="true"></i>
                <span className="sr-only">{link.name}</span>
              </a>
            ))}
          </div>
          <p className="shipping-message">
            Livraison offerte sur toutes les commandes de detail des 75 EUR !
          </p>
          <div></div>
        </div>

        <div className="header-middle">
          <div className="branding">
            <p className="tagline">Canopée Bougie</p>
            <p className="brand-name">L'artisanat à la lumière</p>
          </div>
        </div>

        <nav className="main-nav">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}>
              {link}
            </a>
          ))}
        </nav>

        <div className="header-bottom" style={{ paddingBottom: '1.5rem', paddingRight: '1rem' }}>
          <div></div>
          <div className="auth-links">
            {headerActions.map((action) => (
              <a key={action.label} href={action.href}>
                {action.label}
              </a>
            ))}
            <button type="button" className="icon-button" aria-label="Recherche">
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
            </button>
            <button type="button" className="icon-button" aria-label="Panier">
              <i className="fa-solid fa-bag-shopping" aria-hidden="true"></i>
            </button>
          </div>
          <div></div>
        </div>
      </header>

      <main>
        <section id="hero" className="hero">
          <div className="hero-content">
            <p className="hero-eyebrow">L'artisanat à la lumière</p>
            <h1>
              Bougies artisanales françaises en cire végétale,
              créées avec amour par une famille passionnée
            </h1>
            <a href="/accueil4?shop=true" className="hero-button" style={{ textDecoration: 'none', display: 'inline-block' }}>
              Découvrir la boutique
            </a>
          </div>
        </section>

        <section className="feature-grid">
          <header className="section-header">
            <h2>Nos Collections</h2>
            <p>Trois univers distincts pour sublimer votre intérieur avec des parfums naturels et une élégance intemporelle</p>
          </header>
          <div className="cards-grid">
            {featureCards.map((card) => (
              <article key={card.title}>
                <img src={card.image} alt={card.title} />
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <p className="card-price">{card.price}</p>
                  <button type="button" className="card-button">Découvrir</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="shop-section">
          <header>
            <div className="header-title">
              <h2>Nos Créations</h2>
            </div>
            <p className="section-subtitle">Découvrez notre sélection de bougies artisanales</p>
            <div className="carousel-controls">
              <button
                type="button"
                aria-label="Precedent"
                onClick={showPreviousProducts}
                disabled={!canScrollPrev}
                style={{
                  width: '3rem',
                  height: '3rem',
                  borderRadius: '50%',
                  border: '2px solid #8a8a8a',
                  background: '#ffffff',
                  color: '#2f2a28',
                  fontSize: '1.2rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)',
                }}
              >
                <i className="fa-solid fa-chevron-left" aria-hidden="true"></i>
              </button>
              <button
                type="button"
                aria-label="Suivant"
                onClick={showNextProducts}
                disabled={!canScrollNext}
                style={{
                  width: '3rem',
                  height: '3rem',
                  borderRadius: '50%',
                  border: '2px solid #8a8a8a',
                  background: '#ffffff',
                  color: '#2f2a28',
                  fontSize: '1.2rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)',
                }}
              >
                <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
              </button>
            </div>
          </header>
          <div ref={productGridRef} className="product-grid">
            {bestSellers.map((product) => (
              <article key={product.name} className="product-card">
                <div className="product-image-wrapper">
                  <img src={product.image} alt={product.name} />
                </div>
                <h4>{product.name}</h4>
                <p>{product.price}</p>
                <div className="product-actions">
                  <button type="button">Voir</button>
                  <button
                    type="button"
                    onClick={() => openQuickView(product)}
                    aria-haspopup="dialog"
                  >
                    Aperçu rapide
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="best-sellers">
          <header>
            <h2>Nos Valeurs</h2>
            <p className="section-subtitle">Une passion familiale transmise de génération en génération, au service de l'artisanat français</p>
          </header>
          <div className="values-grid">
            {valuesCards.map((card) => (
              <article key={card.title}>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cta-section">
          <h2>Prêt à illuminer votre intérieur ?</h2>
          <p>Découvrez nos créations artisanales et trouvez la bougie parfaite pour votre chez-vous</p>
          <div className="cta-buttons">
            <a href="/accueil4?shop=true" className="cta-button primary" style={{ textDecoration: 'none' }}>Voir la boutique</a>
            <button type="button" className="cta-button secondary">Nous contacter</button>
          </div>
        </section>

        <section className="instagram-section">
          <h2>Suivez-nous sur Instagram</h2>
          <p className="instagram-handle">@CANOPEEBOUGIE</p>
          <div className="instagram-grid">
            {instagramImages.map((image, index) => (
              <a key={image + index} href="#instagram" className="instagram-item">
                <img src={image} alt="Inspiration de bougies" />
                <div className="instagram-overlay">
                  <i className="fab fa-instagram instagram-icon" aria-hidden="true"></i>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>

      {quickViewProduct && (
        <div className="quick-view-overlay" role="presentation" onClick={closeQuickView}>
          <div
            className="quick-view-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-view-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="quick-view-close"
              onClick={closeQuickView}
              aria-label="Fermer l'aperçu rapide"
            >
              &times;
            </button>
            <div className="quick-view-media">
              <img src={quickViewProduct.image} alt={quickViewProduct.name} />
            </div>
            <div className="quick-view-body">
              <p className="quick-view-eyebrow">Aperçu rapide</p>
              <h3 id="quick-view-title">{quickViewProduct.name}</h3>
              <p className="quick-view-price">{quickViewProduct.price}</p>
              <p className="quick-view-description">
                Bougie coulée à la main en cire végétale, parfumée avec des essences naturelles pour une atmosphère
                chaleureuse. Profitez d&apos;une combustion propre et longue durée.
              </p>
              <div className="quick-view-actions">
                <button type="button" className="button-secondary" onClick={closeQuickView}>
                  Fermer
                </button>
                <button type="button" className="button-primary">
                  Ajouter au panier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="site-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>Canopée Bougie</h3>
            <p>Bougies artisanales françaises en cire végétale</p>
          </div>
        </div>
        <p className="footer-copyright">&copy; 2024 Canopée Bougie. Tous droits réservés. | Mentions légales | CGV</p>
      </footer>

      <div className="theme-switcher">
        <button
          type="button"
          className={`theme-btn ${colorTheme === 'terre' ? 'active' : ''}`}
          onClick={() => setColorTheme('terre')}
          aria-label="Thème Terre"
          title="Thème Terre"
        >
          <span className="theme-color" style={{ background: '#a58f84' }}></span>
        </button>
        <button
          type="button"
          className={`theme-btn ${colorTheme === 'sapin' ? 'active' : ''}`}
          onClick={() => setColorTheme('sapin')}
          aria-label="Thème Vert Sapin"
          title="Thème Vert Sapin"
        >
          <span className="theme-color" style={{ background: '#2d5016' }}></span>
        </button>
        <button
          type="button"
          className={`theme-btn ${colorTheme === 'bordeaux' ? 'active' : ''}`}
          onClick={() => setColorTheme('bordeaux')}
          aria-label="Thème Bordeaux"
          title="Thème Bordeaux"
        >
          <span className="theme-color" style={{ background: '#6b2c3e' }}></span>
        </button>
      </div>

      <div className="page-switcher">
        <a href="/accueil1" className="page-btn active" title="Accueil 1">1</a>
        <a href="/accueil2" className="page-btn" title="Accueil 2">2</a>
        <a href="/accueil3" className="page-btn" title="Accueil 3">3</a>
        <a href="/accueil4" className="page-btn" title="Accueil 4">4</a>
      </div>
    </div>
  )
}

export default Accueil1Page
