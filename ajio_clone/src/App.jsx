import AjioHeader from './components/AjioHeader'
import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import './App.css'

function App() {
  const banners = [
    '/first.avif',
    '/second.avif',
    '/third.avif',
    '/fourth.avif',
    '/five.avif',
    '/siv.avif',
    '/seven.avif',
    '/eight.avif',
    '/nine.avif',
    '/tenth.avif',
  ]

  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  const headlineBanners = [
    { title: "Fashion's Headliners", image: '/second.avif' },
    { title: 'Top Trends', image: '/third.avif' },
    { title: 'Exclusive Menswear', image: '/fourth.avif' },
    { title: 'Dreamy Womenwear', image: '/five.avif' },
  ]

  const topTrends = [
    { name: 'T-Shirts', offer: 'Under 499', image: '/siv.avif' },
    { name: 'Dresses', offer: 'Min 50% Off', image: '/seven.avif' },
    { name: 'Kurta Sets', offer: 'Up To 70% Off', image: '/eight.avif' },
    { name: 'Shirts', offer: 'Min 40% Off', image: '/nine.avif' },
  ]

  const westernWear = [
    { name: 'Polos', offer: 'Min 40% Off', image: '/first.avif' },
    { name: 'Casuals', offer: 'Min 57% Off', image: '/second.avif' },
    { name: 'Formals', offer: 'Up To 60% Off', image: '/third.avif' },
    { name: 'Winterwear', offer: 'Min 40% Off', image: '/fourth.avif' },
  ]

  const footwear = [
    { name: 'Sports Shoes', offer: 'Min 35% Off', image: '/five.avif' },
    { name: 'Sneakers', offer: 'Min 40% Off', image: '/siv.avif' },
    { name: 'Clogs', offer: 'Min 30% Off', image: '/seven.avif' },
    { name: 'Slides', offer: 'Min 30% Off', image: '/eight.avif' },
    { name: 'Casual Shoes', offer: 'Min 30% Off', image: '/nine.avif' },
  ]

  const ethnicWear = [
    { name: 'Saree Sets', offer: '50-60% Off', image: '/tenth.avif' },
    { name: 'Kurta Sets', offer: 'Min 50% Off', image: '/first.avif' },
    { name: 'Festive Picks', offer: 'Min 65% Off', image: '/second.avif' },
    { name: 'Mens Ethnic', offer: 'Min 60% Off', image: '/third.avif' },
  ]

  const innerwear = [
    { name: 'Innerwear', offer: '30-70% Off', image: '/fourth.avif' },
    { name: 'Bras', offer: 'Starting 150', image: '/five.avif' },
    { name: 'Panties', offer: 'Min 30% Off', image: '/siv.avif' },
    { name: 'Nightsuits', offer: 'Min 20% Off', image: '/seven.avif' },
  ]

  useEffect(() => {
    if (!isAutoPlay) {
      return undefined
    }

    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length)
    }, 2000)

    return () => window.clearInterval(timer)
  }, [banners.length, isAutoPlay])

  const moveToPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)
  }

  const moveToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length)
  }

  return (
    <div className="app-root">
      <AjioHeader />

      <section className="hero-carousel" aria-label="AJIO offers carousel">
        <div className="hero-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
          {banners.map((banner, index) => (
            <article className="hero-slide" key={banner} aria-hidden={index !== currentSlide}>
              <img src={banner} alt={`Offer banner ${index + 1}`} loading={index === 0 ? 'eager' : 'lazy'} />
            </article>
          ))}
        </div>

        <button
          type="button"
          className="hero-control hero-control-left"
          onClick={moveToPrev}
          aria-label="Previous banner"
        >
          <ChevronLeft size={22} />
        </button>

        <button
          type="button"
          className="hero-control hero-control-right"
          onClick={moveToNext}
          aria-label="Next banner"
        >
          <ChevronRight size={22} />
        </button>

        <button
          type="button"
          className="hero-pause-btn"
          onClick={() => setIsAutoPlay((prev) => !prev)}
          aria-label={isAutoPlay ? 'Pause autoplay' : 'Resume autoplay'}
        >
          {isAutoPlay ? <Pause size={18} /> : <Play size={18} />}
        </button>

        <div className="hero-dots" role="tablist" aria-label="Choose banner">
          {banners.map((banner, index) => (
            <button
              key={`${banner}-dot`}
              type="button"
              role="tab"
              aria-selected={index === currentSlide}
              aria-label={`Go to banner ${index + 1}`}
              className={`hero-dot ${index === currentSlide ? 'is-active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </section>

      <main className="ajio-page-shell">
        <div className="instant-strip">10% INSTANT DISCOUNT ON PREPAID ORDERS ABOVE 2999</div>

        {headlineBanners.map((banner) => (
          <section className="headline-banner" key={banner.title} aria-label={banner.title}>
            <h2>{banner.title}</h2>
            <article className="headline-banner-card">
              <img src={banner.image} alt={banner.title} loading="lazy" />
            </article>
          </section>
        ))}

        <section className="collection-section" aria-label="Top Trends">
          <h2>Top Trends</h2>
          <div className="collection-grid four-col">
            {topTrends.map((item) => (
              <article className="collection-card" key={item.name}>
                <img src={item.image} alt={item.name} loading="lazy" />
                <div className="collection-meta">
                  <p>{item.name}</p>
                  <strong>{item.offer}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="savings-strip">Up to 10% Savings* with instant discount + AJIO points</div>

        <section className="collection-section" aria-label="Westernwear">
          <h2>Westernwear</h2>
          <div className="collection-grid four-col">
            {westernWear.map((item) => (
              <article className="collection-card" key={item.name}>
                <img src={item.image} alt={item.name} loading="lazy" />
                <div className="collection-meta">
                  <p>{item.name}</p>
                  <strong>{item.offer}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="collection-section" aria-label="Dainty Footwear and Accessories">
          <h2>Dainty Footwear and Accessories</h2>
          <div className="collection-grid five-col">
            {footwear.map((item) => (
              <article className="collection-card" key={item.name}>
                <img src={item.image} alt={item.name} loading="lazy" />
                <div className="collection-meta">
                  <p>{item.name}</p>
                  <strong>{item.offer}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="collection-section" aria-label="Ethnicwear">
          <h2>Ethnicwear</h2>
          <div className="collection-grid four-col">
            {ethnicWear.map((item) => (
              <article className="collection-card" key={item.name}>
                <img src={item.image} alt={item.name} loading="lazy" />
                <div className="collection-meta">
                  <p>{item.name}</p>
                  <strong>{item.offer}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="collection-section" aria-label="Innerwear and Loungewear">
          <h2>Innerwear &amp; Loungewear</h2>
          <div className="collection-grid four-col">
            {innerwear.map((item) => (
              <article className="collection-card" key={item.name}>
                <img src={item.image} alt={item.name} loading="lazy" />
                <div className="collection-meta">
                  <p>{item.name}</p>
                  <strong>{item.offer}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="ajio-cares">AJIO CARES: 100% HANDPICKED STYLES | ASSURED QUALITY | EASY RETURNS</div>
      </main>

      <footer className="mega-footer">
        <section className="footer-top">
          <article>Easy Returns</article>
          <article>Handpicked Styles</article>
          <article>Assured Quality</article>
        </section>

        <section className="footer-links">
          <div>
            <h4>AJIO</h4>
            <a href="#">Who We Are</a>
            <a href="#">Join Our Team</a>
            <a href="#">Terms &amp; Conditions</a>
            <a href="#">Privacy Policy</a>
          </div>
          <div>
            <h4>Help</h4>
            <a href="#">Track Your Order</a>
            <a href="#">Returns</a>
            <a href="#">Payments</a>
            <a href="#">Customer Care</a>
          </div>
          <div>
            <h4>Shop By</h4>
            <a href="#">Men</a>
            <a href="#">Women</a>
            <a href="#">Kids</a>
            <a href="#">Home &amp; Kitchen</a>
          </div>
          <div>
            <h4>Popular Search</h4>
            <a href="#">Sneakers</a>
            <a href="#">T-Shirts</a>
            <a href="#">Kurtas</a>
            <a href="#">Dresses</a>
          </div>
        </section>

        <section className="footer-copy">© 2026 AJIO Clone. Built for learning purpose.</section>
      </footer>
    </div>
  )
}

export default App