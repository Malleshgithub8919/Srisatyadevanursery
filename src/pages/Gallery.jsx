import { assetUrl } from '../utils/assets.js'
import { useState } from 'react'
import { X, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const photos = [
  { src: assetUrl('/images/sri-satyadeva-office-banner.webp'), title: 'Sri Satyadeva Nursery - Srikanth Office', type: 'Our nursery' },
  { src: assetUrl('/images/nursery-kadiyam-aerial.webp'), title: 'Aerial view of the nursery office', type: 'Our nursery' },
  { src: assetUrl('/images/nursery-aerial-wide.webp'), title: 'A wide aerial view of Kadiyam nursery gardens', type: 'Our nursery' },
  { src: assetUrl('/images/nursery-aerial-grounds.webp'), title: 'Nursery gardens and growing areas from above', type: 'Our nursery' },
  { src: assetUrl('/images/nursery-team-visit.webp'), title: 'Welcoming visitors to the nursery', type: 'At the nursery' },
  { src: assetUrl('/images/nursery-tree-planting-ceremony.webp'), title: 'A tree planting celebration at the nursery', type: 'Nursery moments' },
  { src: assetUrl('/images/sri-satyadeva-office-entrance.webp'), title: 'The Sri Satyadeva Nursery office and entrance', type: 'Our nursery' },
  { src: assetUrl('/images/nursery-aerial-overhead.webp'), title: 'The nursery from directly above', type: 'Our nursery' },
  { src: assetUrl('/images/nursery-specimen-tree-1.webp'), title: 'Large specimen trees', type: 'Specimen trees' },
  { src: assetUrl('/images/nursery-specimen-tree-2.webp'), title: 'A specimen tree among nursery plants', type: 'Specimen trees' },
  { src: assetUrl('/images/nursery-mature-tree.webp'), title: 'A mature statement tree', type: 'Specimen trees' },
  { src: assetUrl('/images/nursery-palm-trees.webp'), title: 'Mature palms ready for planting', type: 'Palm trees' },
  { src: assetUrl('/images/nursery-shade-trees.webp'), title: 'Leafy shade trees at the nursery', type: 'Shade trees' },
  { src: assetUrl('/images/nursery-yucca-palm.webp'), title: 'A sculptural yucca palm', type: 'Palm trees' },
  { src: assetUrl('/images/nursery-aerial-overview.webp'), title: 'A wide view across the nursery', type: 'Our nursery' },
  { src: assetUrl('/images/nursery-entrance-opening.webp'), title: 'Sri Satyadeva Nursery entrance', type: 'Our nursery' },
  { src: assetUrl('/images/nursery-visitor-plant-tour.webp'), title: 'Visitors exploring the nursery', type: 'At the nursery' },
  { src: assetUrl('/images/nursery-opening-ceremony.webp'), title: 'A special day at the nursery', type: 'Nursery moments' },
  { src: assetUrl('/images/nursery-tree-delivery.webp'), title: 'A large tree prepared for delivery', type: 'Plant delivery' },
  { src: assetUrl('/images/nursery-tall-trees.webp'), title: 'Tall trees growing in the nursery', type: 'Specimen trees' },
  { src: assetUrl('/images/nursery-grown-specimen.webp'), title: 'Specimen trees ready for gardens', type: 'Specimen trees' },
  { src: assetUrl('/images/cassia-fistula-bloom.webp'), title: 'Cassia fistula in golden bloom', type: 'Flowering trees' },
  { src: assetUrl('/images/cassia-javanica-bloom.webp'), title: 'Cassia javanica flowers', type: 'Flowering trees' },
  { src: assetUrl('/images/satyadeva-golden-chain.webp'), title: 'Satyadeva golden chain flowers', type: 'Flowering trees' },
  { src: assetUrl('/images/sri-satyadeva-nursery-aerial.webp'), title: 'Sri Satyadeva Nursery from above', type: 'Our nursery' },
  { src: assetUrl('/images/kadiyam-flowering-plants.webp'), title: 'Colourful flowering plants', type: 'Flowering plants' },
  { src: assetUrl('/images/kadiyam-fruit-plants.webp'), title: 'Fruit plants growing at the nursery', type: 'Fruit plants' },
  { src: assetUrl('/images/kadiyam-ornamental-plants.webp'), title: 'Ornamental plants and foliage', type: 'Ornamental plants' },
  { src: assetUrl('/images/kadiyam-nursery-plant-rows.webp'), title: 'Rows of plants across the nursery', type: 'Our nursery' },
  { src: assetUrl('/images/nursery-front.webp'), title: 'Welcome to Sri Satyadeva Nursery', type: 'Our nursery' },
  { src: assetUrl('/images/flower-beds.webp'), title: 'Rows of colour in bloom', type: 'Flowering plants' },
  { src: assetUrl('/images/nursery-aerial-delivery.webp'), title: 'A nursery built to grow', type: 'Our nursery' },
  { src: assetUrl('/images/sculpted-topiary.webp'), title: 'Sculpted garden topiary', type: 'Topiary' },
  { src: assetUrl('/images/red-camellia.webp'), title: 'A bright red camellia', type: 'Flowering plants' },
  { src: assetUrl('/images/rose-garden.webp'), title: 'A garden full of roses', type: 'Flowering plants' },
  { src: assetUrl('/images/nursery-overview.webp'), title: 'A view across the nursery', type: 'Our nursery' },
  { src: assetUrl('/images/nursery-entrance.webp'), title: 'Visit our nursery', type: 'Our nursery' },
  { src: assetUrl('/images/sculpted-tree.webp'), title: 'A statement sculpted tree', type: 'Topiary' },
  { src: assetUrl('/images/evergreen-nursery.webp'), title: 'Evergreen plants ready to grow', type: 'Evergreen plants' },
  { src: assetUrl('/images/pink-camellia.webp'), title: 'Pink camellia in bloom', type: 'Flowering plants' },
  { src: assetUrl('/images/nursery-floral-display.webp'), title: 'A colourful nursery display', type: 'Nursery showcase' },
  { src: assetUrl('/images/indoor-foliage.webp'), title: 'Lush foliage plants', type: 'Foliage plants' },
  { src: assetUrl('/images/nursery-landscape.webp'), title: 'Greenery across the nursery', type: 'Our nursery' },
  { src: assetUrl('/images/colorful-foliage.webp'), title: 'Colourful foliage for your space', type: 'Foliage plants' },
  { src: assetUrl('/images/yellow-chrysanthemum.webp'), title: 'Golden chrysanthemums', type: 'Flowering plants' },
  { src: assetUrl('/images/variegated-foliage.webp'), title: 'Beautiful variegated leaves', type: 'Foliage plants' },
  { src: assetUrl('/images/nursery-display.webp'), title: 'A floral display at the nursery', type: 'Nursery showcase' },
  { src: assetUrl('/images/palm-lined-drive.webp'), title: 'A palm-lined nursery pathway', type: 'Our nursery' },
  { src: assetUrl('/images/golden-foliage-rows.webp'), title: 'Rows of golden foliage', type: 'Foliage plants' },
  { src: assetUrl('/images/shade-house-plants.webp'), title: 'Plants growing in the shade house', type: 'Foliage plants' },
  { src: assetUrl('/images/yellow-hibiscus.webp'), title: 'Yellow hibiscus in bloom', type: 'Flowering plants' },
  { src: assetUrl('/images/landscape-flowerbed.webp'), title: 'A garden bed in bright colours', type: 'Garden displays' },
  { src: assetUrl('/images/hanging-spider-plants.webp'), title: 'Hanging spider plants', type: 'Indoor plants' },
  { src: assetUrl('/images/purple-foliage-trees.webp'), title: 'Purple foliage plants', type: 'Foliage plants' },
  { src: assetUrl('/images/flowering-shrubs.webp'), title: 'Flowering shrubs across the nursery', type: 'Flowering plants' },
  { src: assetUrl('/images/desert-rose-collection.webp'), title: 'Desert roses ready to bloom', type: 'Flowering plants' },
  { src: assetUrl('/images/nursery-gardeners.webp'), title: 'Care that helps every plant grow', type: 'At the nursery' },
  { src: assetUrl('/images/colorful-shrubs.webp'), title: 'Colourful shrubs for your garden', type: 'Foliage plants' },
  { src: assetUrl('/images/flowering-plant.webp'), title: 'A vibrant flowering plant', type: 'Flowering plants' },
  { src: assetUrl('/images/topiary-nursery-garden.webp'), title: 'Topiary across the nursery garden', type: 'Topiary' },
  { src: assetUrl('/images/colorful-nursery-shrub.webp'), title: 'A colourful shrub in the nursery', type: 'Foliage plants' },
  { src: assetUrl('/images/rows-of-green-shrubs.webp'), title: 'Neatly grown rows of green shrubs', type: 'Foliage plants' },
  { src: assetUrl('/images/purple-flowering-shrubs.webp'), title: 'Purple flowers among the greenery', type: 'Flowering plants' },
  { src: assetUrl('/images/ornamental-nursery-shrub.webp'), title: 'An ornamental shrub ready to plant', type: 'Foliage plants' },
  { src: assetUrl('/images/chrysanthemum-display.webp'), title: 'Chrysanthemums in a range of colours', type: 'Flowering plants' },
  { src: assetUrl('/images/purple-flower-garden.webp'), title: 'A garden path lined with purple blooms', type: 'Flowering plants' },
  { src: assetUrl('/images/colorful-flower-beds.webp'), title: 'Colourful rows of flowering plants', type: 'Flowering plants' },
  { src: assetUrl('/images/nursery-plant-delivery.webp'), title: 'Plants ready for delivery', type: 'At the nursery' },
  { src: assetUrl('/images/nursery-sunset.webp'), title: 'The nursery at sunset', type: 'Our nursery' },
  { src: assetUrl('/images/aerial-nursery-garden.webp'), title: 'A wide view across the nursery', type: 'Our nursery' },
  { src: assetUrl('/images/orange-chrysanthemum.webp'), title: 'Orange chrysanthemums in bloom', type: 'Flowering plants' },
  { src: assetUrl('/images/nursery-aerial-view.webp'), title: 'Our nursery seen from above', type: 'Our nursery' },
  { src: assetUrl('/images/nursery-greenery-rows.webp'), title: 'Rows of nursery greenery', type: 'Foliage plants' },
  { src: assetUrl('/images/nursery-gardeners-pruning.webp'), title: 'Our team caring for nursery plants', type: 'At the nursery' },
  { src: assetUrl('/images/nursery-entrance-garden.webp'), title: 'The garden at our nursery entrance', type: 'Our nursery' },
  { src: assetUrl('/images/rows-of-garden-shrubs.webp'), title: 'Garden shrubs growing in rows', type: 'Foliage plants' },
  { src: assetUrl('/images/nursery-flowering-shrubs.webp'), title: 'Flowering shrubs at the nursery', type: 'Flowering plants' },
  { src: assetUrl('/images/potted-flowering-shrub.webp'), title: 'A potted shrub covered in flowers', type: 'Flowering plants' },
  { src: assetUrl('/images/variegated-shrubs.webp'), title: 'Rows of variegated shrubs', type: 'Foliage plants' },
  { src: assetUrl('/images/orange-fruit-plants.webp'), title: 'Potted orange fruit plants', type: 'Fruit plants' },
  { src: assetUrl('/images/croton-plant.webp'), title: 'Colourful croton foliage', type: 'Ornamental plants' },
]
export default function Gallery() {
  const [active, setActive] = useState(null)
  return <>
    <section className="page-hero page-hero-gallery" style={{ backgroundImage: `url(${assetUrl('/images/flower-beds.webp')})` }}>
      <div className="container">
        <span className="eyebrow">GREEN INSPIRATION</span>
        <h1>A gallery that <em>grows.</em></h1>
        <p>Explore plant and garden imagery to spark ideas for your own green space.</p>
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>Gallery</span>
        </div>
      </div>
    </section>
    <section className="section-pad">
      <div className="container">
        <div className="gallery-intro">
          <p>Take a closer look at Sri Satyadeva Nursery, from our growing spaces and garden displays to the plants we care for.</p>
          <Link className="text-link" to="/contact">Share a gallery enquiry <ArrowUpRight size={16}/></Link>
        </div>
        <div className="gallery-grid">
          {photos.map((photo, i) => (
            <button className={`gallery-tile gallery-tile-${i+1}`} key={photo.src} onClick={() => setActive(photo)} aria-label={`View ${photo.title}`}>
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy" decoding="async"
                onError={(e) => {
                  e.currentTarget.onerror = null
                  e.currentTarget.src = assetUrl('/images/nursery-landscape.webp')
                }}
              />
              <span className="gallery-caption">
                <small>{photo.type}</small>
                <strong>{photo.title}</strong>
                <ArrowUpRight size={18}/>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>

    {active && <div className="lightbox" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setActive(null)}><button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close image"><X/></button><img src={active.src} alt={active.title}/><p>{active.title}</p></div>}
  </>
}