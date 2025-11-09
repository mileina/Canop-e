import { useEffect, useState } from 'react'

import './style-canopee-accueil3.css'

const heroSlides = [
  {
    id: 'collection-classique',
    image: new URL('./assets/accueil3/header/classique.jpg', import.meta.url).href,
    eyebrow: 'Collection Signature',
    title: 'Collection Classique',
    description: 'Nos parfums intemporels inspirés de la nature française, dans des contenants élégants et épurés.',
    link: '#collection',
  },
  {
    id: 'collection-botanique',
    image: new URL('./assets/accueil3/header/botanique.jpg', import.meta.url).href,
    eyebrow: 'Édition Limitée',
    title: 'Collection Botanique',
    description: 'Des bougies ornées de fleurs séchées et herbes aromatiques pour une expérience sensorielle unique.',
    link: '#collection',
  },
  {
    id: 'collection-luxe',
    image: new URL('./assets/accueil3/header/luxe.jpg', import.meta.url).href,
    eyebrow: 'Signature Canopée',
    title: 'Collection Luxe',
    description: 'Nos pièces exceptionnelles en cire végétale pure, alliant puissance aromatique et design sophistiqué.',
    link: '#collection',
  },
  {
    id: 'collection-ceramique',
    image: new URL('./assets/accueil3/header/ceramique.jpg', import.meta.url).href,
    eyebrow: 'Artisanat Français',
    title: 'Collection Céramique',
    description: 'Nos bougies présentées dans des créations en céramique tournée et émaillée à la main.',
    link: '#collection',
  },
]

const serumImage = new URL('./assets/accueil3/png/1-removebg-preview (1).png', import.meta.url).href
const productLifestyle = new URL('./assets/accueil3/png/droite.jpg', import.meta.url).href
const ingredientImage = new URL('./assets/section 3/10.jpg', import.meta.url).href
const portraitImage = new URL('./assets/section 3/7.jpg', import.meta.url).href

const rituals = [
  { icon: 'fa-solid fa-leaf', label: 'Cire 100% naturelle' },
  { icon: 'fa-solid fa-hand-fist', label: 'Façonné à la main' },
  { icon: 'fa-solid fa-flag', label: 'Fabriqué en France' },
  { icon: 'fa-solid fa-earth-europe', label: 'Écologique' },
  { icon: 'fa-solid fa-star', label: 'Parfums naturels' },
]

const VISIBLE_PRODUCTS = 5

const keyIngredients = [
  {
    title: 'Cire Végétale Premium',
    description: 'Obtenue à partir d\'huiles végétales naturelles, pour une combustion propre et durable.',
  },
  {
    title: 'Essences Botaniques',
    description: 'Sélectionnées avec soin, extraites de plantes et fleurs cultivées en France.',
  },
  {
    title: 'Huiles Essentielles',
    description: 'De qualité thérapeutique, pour des parfums authentiques et complexes.',
  },
  {
    title: 'Mèches Coton Bio',
    description: 'Pures et sans plomb, pour une flamme stable et une diffusion uniforme du parfum.',
  },
]

const featuredProducts = [
  {
    id: 'citronnelle',
    title: 'Bougie Citronnelle',
    price: '24,00 €',
    description: 'Parfum frais et acidulé, essence pure de citronnelle.',
    image: new URL('./assets/accueil3/boutique/citron.jpg', import.meta.url).href,
  },
  {
    id: 'bois-feu',
    title: 'Bougie Bois de Feu',
    price: '28,00 €',
    description: 'Notes boisées chaleureuses, ambiance cosy et apaisante.',
    image: new URL('./assets/accueil3/boutique/bois.jpg', import.meta.url).href,
  },
  {
    id: 'epicea',
    title: 'Bougie Épicéa',
    price: '26,00 €',
    description: 'Essences de sapin frais, senteur forestière authentique.',
    image: new URL('./assets/accueil3/boutique/epice.jpg', import.meta.url).href,
  },
  {
    id: 'trio-ambre',
    title: 'Sélection 3 Ambre',
    price: '70,00 €',
    description: 'Trio de bougies premium, parfums complémentaires.',
    image: new URL('./assets/accueil3/boutique/3maison.jpg', import.meta.url).href,
  },
  {
    id: 'mason-jar',
    title: 'Sélection 3 Mason',
    price: '68,00 €',
    description: 'Coffret découverte en bocaux réutilisables.',
    image: new URL('./assets/accueil3/boutique/lavande.jpg', import.meta.url).href,
  },
  {
    id: 'ambre-lavande',
    title: 'Verre Ambre Lavande',
    price: '32,00 €',
    description: 'Lavande de Provence, parfum délicat et naturel.',
    image: new URL('./assets/accueil3/boutique/lavande.jpg', import.meta.url).href,
  },
]


const Accueil3Page = () => {
  const [currentHero, setCurrentHero] = useState(0)
  const [visibleStart, setVisibleStart] = useState(0)
  const [colorTheme, setColorTheme] = useState<'marine' | 'sapin' | 'ambre'>('marine')
  const maxStart = Math.max(0, featuredProducts.length - VISIBLE_PRODUCTS)
  const visibleProducts = featuredProducts.slice(visibleStart, visibleStart + VISIBLE_PRODUCTS)

  const handleProductNavigate = (direction: 'left' | 'right') => {
    setVisibleStart((current) => {
      if (direction === 'left') {
        return Math.max(0, current - 1)
      }
      return Math.min(maxStart, current + 1)
    })
  }

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentHero((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1))
    }, 6000)
    return () => window.clearInterval(interval)
  }, [])

  const goToHero = (index: number) => {
    setCurrentHero(index)
  }

  const showPrevHero = () => {
    setCurrentHero((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1))
  }

  const showNextHero = () => {
    setCurrentHero((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1))
  }

  const activeHero = heroSlides[currentHero]
  const appliedTheme = colorTheme === 'marine' ? undefined : colorTheme

  return (
    <div className="canopee3-page" data-canopee3-theme={appliedTheme}>
      <header className="canopee3-header">
        <div className="canopee3-topline">
          <div className="topline-track">
            <span>Livraison offerte sur toutes les commandes dès 75 € — Bougies artisanales françaises — Cire 100% naturelle — Livraison offerte</span>
            <span>Livraison offerte sur toutes les commandes dès 75 € — Bougies artisanales françaises — Cire 100% naturelle — Livraison offerte</span>
            <span>Livraison offerte sur toutes les commandes dès 75 € — Bougies artisanales françaises — Cire 100% naturelle — Livraison offerte</span>
            <span>Livraison offerte sur toutes les commandes dès 75 € — Bougies artisanales françaises — Cire 100% naturelle — Livraison offerte</span>
          </div>
        </div>
        <div className="canopee3-mainbar">
          <div className="canopee3-logo" aria-label="Canopée Bougie">
            Canopée Bougie
          </div>
          <nav className="canopee3-main-nav" aria-label="Navigation principale">
            <a href="#collections">Collections</a>
            <a href="#about">Notre Histoire</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="canopee3-nav-actions">
            <button type="button" aria-label="Rechercher">
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
            </button>
            <button type="button" aria-label="Connexion">
              <i className="fa-regular fa-circle-user" aria-hidden="true"></i>
            </button>
            <button type="button" aria-label="Panier">
              <i className="fa-solid fa-bag-shopping" aria-hidden="true"></i>
              <span>0</span>
            </button>
          </div>
        </div>
      </header>

      <main className="canopee3-main">
        <section className="canopee3-bottom-hero" aria-labelledby="bottom-hero-title">
          <button type="button" className="hero-arrow is-left" onClick={showPrevHero} aria-label="Collection précédente">
            <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
          </button>
          <figure className="bottom-media" key={activeHero.id}>
            <img src={activeHero.image} alt={activeHero.title} loading="lazy" />
          </figure>
          <article className="bottom-copy">
            <p className="eyebrow">{activeHero.eyebrow}</p>
            <h2 id="bottom-hero-title">{activeHero.title}</h2>
            <p>{activeHero.description}</p>
            <a href={activeHero.link} className="text-link is-underlined">
              Découvrir la collection
            </a>
          </article>
          <button type="button" className="hero-arrow is-right" onClick={showNextHero} aria-label="Collection suivante">
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </button>
          <div className="canopee3-slider-dots" role="tablist" aria-label="Navigation carousel">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`slider-dot ${index === currentHero ? 'is-active' : ''}`}
                aria-label={`Afficher la collection ${index + 1}`}
                aria-selected={index === currentHero}
                role="tab"
                onClick={() => goToHero(index)}
              />
            ))}
          </div>
        </section>

        <section className="canopee3-product-hero">
          <article className="product-panel">
            <div className="product-image">
              <img src={serumImage} alt="Bougie signature Canopée Bougie" loading="lazy" />
            </div>
            <h3>Bougie Signature Canopée</h3>
            <p className="product-price">45,00 €</p>
            <p className="product-text">Notre bougie phare : cire végétale de qualité premium avec des notes boisées et fleuries pour une ambiance intemporelle.</p>
            <button type="button" className="button-outline is-underlined">
              Ajouter au panier
            </button>
          </article>
          <figure className="product-media">
            <img src={productLifestyle} alt="Ambiance créée par nos bougies" loading="lazy" />
          </figure>
        </section>

        <section className="canopee3-rituals" aria-label="Nos engagements">
          {rituals.map((item) => (
            <article key={item.label}>
              <i className={item.icon} aria-hidden="true"></i>
              <p>{item.label}</p>
            </article>
          ))}
        </section>

        <section className="canopee3-product-shell" aria-label="Nos créations">
          <button
            type="button"
            className="grid-arrow is-left"
            aria-label="Fiche précédente"
            onClick={() => handleProductNavigate('left')}
            disabled={visibleStart === 0}
          >
            <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
          </button>
          <div className="canopee3-product-grid">
            {visibleProducts.map((product) => (
              <article key={product.id} className="canopee3-product-card">
                <div className="card-media">
                  <img src={product.image} alt={product.title} loading="lazy" />
                </div>
                <div className="card-body">
                  <p className="eyebrow">{product.price}</p>
                  <h4>{product.title}</h4>
                  <p>{product.description}</p>
                  <button type="button" className="button-outline">
                    Ajouter au panier
                  </button>
                </div>
              </article>
            ))}
          </div>
          <button
            type="button"
            className="grid-arrow is-right"
            aria-label="Fiche suivante"
            onClick={() => handleProductNavigate('right')}
            disabled={visibleStart === maxStart}
          >
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </button>
        </section>

        <section className="canopee3-ingredients" aria-labelledby="ingredients-title">
          <figure className="ingredients-media">
            <img src={ingredientImage} alt="Détail d'une bougie artisanale Canopée" loading="lazy" />
          </figure>
          <article className="ingredients-body">
            <p className="eyebrow">Nos ingrédients</p>
            <h3 id="ingredients-title">Qualité Premium</h3>
            <ul>
              {keyIngredients.map((ingredient) => (
                <li key={ingredient.title}>
                  <strong>{ingredient.title}</strong>
                  <p>{ingredient.description}</p>
                </li>
              ))}
            </ul>
            <button type="button" className="button-outline is-underlined">
              En savoir plus
            </button>
          </article>
        </section>

        <section className="canopee3-portrait">
          <img src={portraitImage} alt="Portrait avec bougie Canopée Bougie" loading="lazy" />
          <span className="portrait-wordmark">Canopée</span>
        </section>

        <section className="canopee3-testimonials" aria-labelledby="testimonials-title">
          <div className="testimonials-header">
            <div>
              <p className="eyebrow">Avis Clients</p>
              <h3 id="testimonials-title">Découvrez les témoignages de nos clients</h3>
            </div>
            <button type="button" className="button-outline is-underlined">
              Laisser un avis
            </button>
          </div>
          <div className="testimonials-grid">
            {customerVoices.map((voice) => (
              <article key={voice.title} className="testimonial-card">
                <h4>{voice.title}</h4>
                <p>{voice.content}</p>
                <span>{voice.author}</span>
              </article>
            ))}
          </div>
        </section>

        <footer className="canopee3-footer">
          <div className="footer-top">
            <div className="footer-column">
              <h4 className="footer-title"><i className="fas fa-shopping-bag"></i> Découvrir</h4>
              <ul>
                <li><a href="#shop">Nos produits</a></li>
                <li><a href="#about">Notre histoire</a></li>
                <li><a href="#journal">Le journal</a></li>
                <li><a href="#contact">Nous contacter</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4 className="footer-title"><i className="fas fa-info-circle"></i> Informations</h4>
              <ul>
                <li><a href="#mentions">Mentions légales</a></li>
                <li><a href="#privacy">Politique de confidentialité</a></li>
                <li><a href="#cgv">Conditions générales</a></li>
                <li><a href="#shipping">Livraisons</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4 className="footer-title"><i className="fas fa-share-alt"></i> Nous suivre</h4>
              <div className="footer-socials">
                <a href="#instagram" aria-label="Instagram" className="social-link">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#facebook" aria-label="Facebook" className="social-link">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#pinterest" aria-label="Pinterest" className="social-link">
                  <i className="fab fa-pinterest-p"></i>
                </a>
                <a href="#twitter" aria-label="Twitter" className="social-link">
                  <i className="fab fa-twitter"></i>
                </a>
              </div>
            </div>
            <div className="footer-column">
              <h4 className="footer-title"><i className="fas fa-envelope"></i> Contact</h4>
              <ul className="footer-contact">
                <li><a href="mailto:contact@canopee-bougie.fr">contact@canopee-bougie.fr</a></li>
                <li><i className="fas fa-phone"></i> +33 (0)X XX XX XX XX</li>
                <li><i className="fas fa-leaf"></i> Artisanat français</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Canopée Bougie. Tous droits réservés.</p>
            <div className="footer-bottom-links">
              <a href="#mentions">Mentions légales</a>
              <span>•</span>
              <a href="#cgv">CGV</a>
            </div>
          </div>
        </footer>
      </main>

      <div className="theme-switcher">
        <button
          type="button"
          className={`theme-btn ${colorTheme === 'marine' ? 'active' : ''}`}
          onClick={() => setColorTheme('marine')}
          aria-label="Thème Bleu Canopée"
          title="Thème Bleu Canopée"
        >
          <span className="theme-color" style={{ background: 'linear-gradient(135deg, #9fb7df, #5c74b1)' }}></span>
        </button>
        <button
          type="button"
          className={`theme-btn ${colorTheme === 'sapin' ? 'active' : ''}`}
          onClick={() => setColorTheme('sapin')}
          aria-label="Thème Vert & Beige"
          title="Thème Vert & Beige"
        >
          <span className="theme-color" style={{ background: 'linear-gradient(135deg, #4c6b4f, #d9ceb4)' }}></span>
        </button>
        <button
          type="button"
          className={`theme-btn ${colorTheme === 'ambre' ? 'active' : ''}`}
          onClick={() => setColorTheme('ambre')}
          aria-label="Thème Ambre"
          title="Thème Ambre"
        >
          <span className="theme-color" style={{ background: 'linear-gradient(135deg, #b65c38, #f2c5a7)' }}></span>
        </button>
      </div>

      <div className="page-switcher">
        <a href="/accueil1" className="page-btn" title="Accueil 1">1</a>
        <a href="/accueil2" className="page-btn" title="Accueil 2">2</a>
        <a href="/accueil3" className="page-btn active" title="Accueil 3">3</a>
        <a href="/accueil4" className="page-btn" title="Accueil 4">4</a>
      </div>
    </div>
  )
}

export default Accueil3Page

const customerVoices = [
  {
    title: 'Qualité Exceptionnelle',
    content:
      'Les bougies Canopée Bougie transforment mon intérieur. La cire naturelle brûle lentement et parfaitement, sans odeur artificielle.',
    author: 'Marie L.',
  },
  {
    title: 'Parfum Authentique',
    content:
      'Enfin des bougies avec de vrais parfums naturels ! La collection Botanique est devenue ma préférée pour les soirées relaxantes.',
    author: 'Sophie B.',
  },
  {
    title: 'Indispensable',
    content:
      'Les bougies Canopée Bougie sont devenues essentielles dans mon rituel quotidien. Ambiance magnifique et qualité exceptionnelle.',
    author: 'Prune T.',
  },
]
