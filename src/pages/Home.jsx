import { assetUrl } from '../utils/assets.js'
import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Sprout, Truck, HeartHandshake, Leaf } from 'lucide-react'
import { Link } from 'react-router-dom'
import { plants } from '../data/plants'
import { business } from '../config/business'
import PlantCard from '../components/PlantCard'
import '../styles/home-gallery.css'

const heroSlides = [
  { src: assetUrl('/images/nursery-kadiyam-aerial.webp'), label: 'Aerial view of the nursery office' },
  { src: assetUrl('/images/nursery-aerial-wide.webp'), label: 'A wide aerial view of Kadiyam nursery gardens' },
  { src: assetUrl('/images/nursery-aerial-overhead.webp'), label: 'Overhead view of the nursery plant rows' },
  { src: assetUrl('/images/nursery-entrance-opening.webp'), label: 'Sri Satyadeva Nursery entrance' },
  { src: assetUrl('/images/nursery-aerial-overview.webp'), label: 'Aerial view of Sri Satyadeva Nursery' },
  { src: assetUrl('/images/sri-satyadeva-nursery-aerial.webp'), label: 'Sri Satyadeva Nursery from above' },
  { src: assetUrl('/images/flower-beds.webp'), label: 'Flowering plants growing in rows' },
  { src: assetUrl('/images/nursery-landscape.webp'), label: 'Sri Satyadeva Nursery grounds' },
  { src: assetUrl('/images/nursery-floral-display.webp'), label: 'Colourful display at the nursery' },
  { src: assetUrl('/images/aerial-nursery-overview.webp'), label: 'Aerial nursery overview' },
  { src: assetUrl('/images/colorful-shrubs.webp'), label: 'Rows of colourful nursery shrubs' },
  { src: assetUrl('/images/landscape-flowerbed.webp'), label: 'Colourful landscape flowerbed' },
  { src: assetUrl('/images/aerial-nursery-plant-rows.webp'), label: 'Aerial view of nursery plant rows' },
]

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(() => {
      setActiveSlide(current => (current + 1) % heroSlides.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [])

  const showPreviousSlide = () => setActiveSlide(current => (current - 1 + heroSlides.length) % heroSlides.length)
  const showNextSlide = () => setActiveSlide(current => (current + 1) % heroSlides.length)

  return <>
    <section className="hero" aria-label="Sri Satyadeva Nursery photo slideshow">
      <div className="hero-slides" aria-hidden="true">{heroSlides.map((slide, index) => <img className={`hero-slide${index === activeSlide ? ' is-active' : ''}`} key={slide.src} src={slide.src} alt="" loading={index === 0 ? 'eager' : 'lazy'}/>)}</div>
      <div className="hero-shade"></div>
      <div className="hero-controls" aria-label="Slideshow controls">
        <button type="button" onClick={showPreviousSlide} aria-label="Show previous photo"><ChevronLeft size={17}/></button>
        <div className="hero-slide-indicators">{heroSlides.map((slide, index) => <button type="button" key={slide.src} className={index === activeSlide ? 'is-active' : ''} onClick={() => setActiveSlide(index)} aria-label={`Show photo ${index + 1}: ${slide.label}`} aria-pressed={index === activeSlide}/>)}</div>
        <button type="button" onClick={showNextSlide} aria-label="Show next photo"><ChevronRight size={17}/></button>
      </div>
    </section>

    <section className="home-video-section section-pad"><div className="container">
      <div className="section-heading"><div><span className="eyebrow">TAKE A LOOK AROUND</span><h2>Visit Sri Satyadeva <em>Nursery.</em></h2></div><p>See our nursery, growing spaces and plant collection in this short video.</p></div>
      <video className="home-nursery-video" controls playsInline preload="metadata" poster={assetUrl("/images/sri-satyadeva-office-banner.webp")} aria-label="Video tour of Sri Satyadeva Nursery">
        <source src={assetUrl("/videos/sri-satyadeva-nursery-tour.mp4")} type="video/mp4"/>
        Your browser does not support HTML video.
      </video>
    </div></section>

    <section className="intro-section section-pad">
      <div className="container intro-grid">
        <div className="intro-heading"><span className="eyebrow welcome-highlight">WELCOME TO OUR NURSERY</span></div>
        <div className="intro-image-wrap"><img src={assetUrl("/images/welcome-nursery-aerial.webp")} alt="Aerial view of Sri Satyadeva Nursery entrance and growing areas" loading="lazy" decoding="async"/><div className="image-caption"><Leaf size={17}/><span>Make room for green.</span></div></div>
        <div className="intro-copy"><span className="nursery-native-name">{business.nativeName}</span><h2>A Beautiful Green World<br/><em>Spread Across 150 Acres</em></h2><p>Welcome to <strong>Sri Satyadeva Nursery</strong>, a leading destination for plants and greenery, spread across an impressive <strong>150 acres of land</strong>. Our nursery offers a vast natural environment dedicated to growing, nurturing, and supplying quality plants.</p><p>With 150 acres of lush greenery, we are committed to promoting nature, supporting plant lovers, and helping customers create beautiful green spaces. We believe that plants are the foundation of a healthy environment and contribute to a greener tomorrow.</p><Link className="text-link" to="/about">Get to know us <ArrowUpRight size={17}/></Link></div>
      </div>
    </section>

    <section className="featured-section section-pad"><div className="container">
      <div className="section-heading"><div><span className="eyebrow">A FEW GREEN FAVOURITES</span><h2>Meet your next <em>plant.</em></h2></div><p>Explore a selection from our sample catalogue. Contact us to confirm actual varieties and availability.</p></div>
      <div className="plant-grid">{plants.slice(0, 4).map(plant => <PlantCard key={plant.id} plant={plant}/>)}</div>
      <div className="center-action"><Link className="button button-dark" to="/plants">Explore the collection <ArrowUpRight size={17}/></Link></div>
    </div></section>

    <section className="home-gallery-section section-pad"><div className="container">
      <div className="section-heading"><div><span className="eyebrow">FRESH FROM OUR NURSERY</span><h2>A closer look at <em>what grows.</em></h2></div><p>Explore the plants and greenery growing at Sri Satyadeva Nursery.</p></div>
      <div className="home-gallery-grid">
        <Link className="home-gallery-card" to="/plants">
          <img src={assetUrl("/images/variegated-shrubs.webp")} alt="Rows of variegated shrubs growing at the nursery" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Foliage plants</small><strong>Variegated shrubs</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/plants">
          <img src={assetUrl("/images/orange-fruit-plants.webp")} alt="Potted orange fruit plants displayed at the nursery" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Fruit plants</small><strong>Potted orange plants</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/plants">
          <img src={assetUrl("/images/colorful-foliage.webp")} alt="Colourful ornamental foliage at the nursery" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Ornamental plants</small><strong>Colourful nursery foliage</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/sri-satyadeva-office-banner.webp")} alt="Sri Satyadeva Nursery grounds and Srikanth Office" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Our nursery</small><strong>Visit Sri Satyadeva Nursery</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/sri-satyadeva-office-entrance.webp")} alt="Aerial view of the Sri Satyadeva Nursery office entrance" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Our nursery</small><strong>Welcome to our nursery</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/nursery-aerial-grounds.webp")} alt="Aerial view of the nursery grounds and growing areas" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Our nursery</small><strong>Nursery gardens from above</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/nursery-tree-planting-ceremony.webp")} alt="Visitors planting a tree at the nursery" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Nursery moments</small><strong>Growing greener together</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/nursery-specimen-tree-1.webp")} alt="Large specimen trees for gardens and landscapes" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Specimen trees</small><strong>Large trees for landscapes</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/nursery-palm-trees.webp")} alt="Mature palms growing at Sri Satyadeva Nursery" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Palm trees</small><strong>Mature palms ready to plant</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/cassia-fistula-bloom.webp")} alt="Golden flowers on a Cassia fistula tree" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Flowering trees</small><strong>Cassia fistula in bloom</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/satyadeva-golden-chain.webp")} alt="Golden chain flowers growing among green leaves" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Flowering trees</small><strong>Satyadeva golden chain</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/aerial-nursery-overview.webp")} alt="Aerial view of nursery growing areas and plant rows" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Our nursery</small><strong>A view across the nursery</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/flower-beds.webp")} alt="Flowering nursery beds with plants growing in rows" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Flowering plants</small><strong>Colour across the nursery</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/nursery-landscape.webp")} alt="The nursery entrance and flowering growing spaces" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>At the nursery</small><strong>Our nursery grounds</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/nursery-floral-display.webp")} alt="Colourful flower display at Sri Satyadeva Nursery" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Flowering plants</small><strong>A colourful nursery display</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/nursery-overview.webp")} alt="Wide aerial view of the nursery grounds and greenhouses" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Our nursery</small><strong>Growing spaces from above</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/flowering-shrubs.webp")} alt="Flowering shrubs growing at the nursery" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Flowering plants</small><strong>Flowering nursery shrubs</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/landscape-flowerbed.webp")} alt="Colourful flower beds across the nursery" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Garden displays</small><strong>Flower beds in bloom</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/aerial-nursery-plant-rows.webp")} alt="Aerial view of green plant rows and nursery delivery paths" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Our nursery</small><strong>Rows of nursery greenery</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/kadiyam-flowering-plants.webp")} alt="Colourful flowering plants growing in nursery pots" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Flowering plants</small><strong>Colourful blooms at the nursery</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/kadiyam-fruit-plants.webp")} alt="Young fruit trees growing in rows at the nursery" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Fruit plants</small><strong>Fruit trees ready to grow</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/kadiyam-ornamental-plants.webp")} alt="Ornamental plants and colourful foliage at the nursery" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Ornamental plants</small><strong>Foliage for greener spaces</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/sri-satyadeva-nursery-aerial.webp")} alt="Aerial view of Sri Satyadeva Nursery and its plant rows" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>Our nursery</small><strong>Our nursery grounds</strong><ArrowUpRight size={18}/></span>
        </Link>
        <Link className="home-gallery-card" to="/gallery">
          <img src={assetUrl("/images/kadiyam-nursery-plant-rows.webp")} alt="Green plants arranged along pathways at the nursery" loading="lazy" decoding="async"/>
          <span className="home-gallery-caption"><small>At the nursery</small><strong>Explore our growing spaces</strong><ArrowUpRight size={18}/></span>
        </Link>
      </div>
    </div></section>

    <section className="values-section section-pad"><div className="container values-grid">
      <div className="values-image"><img src={assetUrl("/images/kadiyam-ornamental-plants.webp")} alt="Ornamental plants and colourful foliage at Sri Satyadeva Nursery" loading="lazy" decoding="async"/><div className="values-stamp"><Sprout size={25}/><span>Grow at<br/>your pace</span></div></div>
      <div className="values-copy"><span className="eyebrow">THE WAY WE GROW</span><h2>Good plants.<br/><em>Thoughtful choices.</em></h2><p>Every space is different. We want to help you find plants that suit your garden, your plans and the care you can give them.</p>
        <div className="value-list"><div><span><Check size={17}/></span><div><strong>Choices for every space</strong><p>Explore options for indoor, outdoor and larger growing spaces.</p></div></div><div><span><Check size={17}/></span><div><strong>Guidance when you need it</strong><p>Ask about plant varieties, quantities and care requirements.</p></div></div><div><span><Check size={17}/></span><div><strong>Enquiries made simple</strong><p>Share your requirements directly through our order enquiry form.</p></div></div></div>
        <Link className="text-link" to="/services">Discover nursery services <ArrowUpRight size={17}/></Link>
      </div>
    </div></section>

    <section className="service-strip section-pad"><div className="container"><div className="section-heading"><div><span className="eyebrow">MORE THAN PLANTS</span><h2>Let's grow something <em>together.</em></h2></div><Link className="text-link" to="/services">View services <ArrowUpRight size={17}/></Link></div><div className="service-mini-grid"><div><span><Sprout/></span><h3>Garden inspiration</h3><p>Explore ideas for greener everyday spaces.</p></div><div><span><Truck/></span><h3>Bulk plant enquiries</h3><p>Tell us about your quantity and project needs.</p></div><div><span><HeartHandshake/></span><h3>Personal guidance</h3><p>Contact us to discuss your plant requirements.</p></div></div></div></section>

  </>
}