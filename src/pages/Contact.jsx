import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, ArrowUpRight, MessageCircle, Globe2 } from 'lucide-react'
import { business, getWhatsAppUrl } from '../config/business'
import { assetUrl } from '../utils/assets.js'
import '../styles/contact-map.css'

export default function Contact() {
  const url = getWhatsAppUrl(`Hello ${business.name}, I would like to enquire about plants and nursery services.`)
  const mapQuery = encodeURIComponent(business.address)
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`
  return <>
    <section className="page-hero page-hero-contact" style={{ backgroundImage: `url(${assetUrl('/images/aerial-nursery-overview.webp')})` }}>
      <div className="container">
        <span className="eyebrow">WE'D LOVE TO HEAR FROM YOU</span>
        <h1>Let's talk <em>plants.</em></h1>
        <p>Have a question about a plant, availability or a growing project? Reach out to us.</p>
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>Contact</span>
        </div>
      </div>
    </section>

    <section className="section-pad"><div className="container contact-grid"><div className="contact-copy"><span className="eyebrow">GET IN TOUCH</span><h2>Tell us what you're <em>growing.</em></h2><p>Share your plant list, quantity and delivery details through our order enquiry form. Contact our team for plant availability, landscaping requirements and visits to the nursery.</p><div className="contact-info"><div><span><MapPin/></span><p><small>Visit us</small><strong>{business.address || 'Nursery address to be added'}</strong></p></div><div><span><Phone/></span><p><small>Call us</small><strong><a href={`tel:${business.phoneNumber.replace(/[^\d+]/g, '')}`}>{business.phoneNumber || 'Contact number to be added'}</a></strong></p></div><div><span><Mail/></span><p><small>Email</small><strong><a href={`mailto:${business.email}`}>{business.email || 'Email address to be added'}</a></strong></p></div><div><span><Globe2/></span><p><small>Website</small><strong><a href={business.website} target="_blank" rel="noreferrer">{business.website.replace('https://', '').replace(/\/$/, '')}</a></strong></p></div><div><span><Clock/></span><p><small>Opening hours</small><strong>{business.openingHours}</strong></p></div></div></div><div className="contact-card"><div className="contact-card-top"><span><MessageCircle size={22}/></span><span className="eyebrow">PLANT ENQUIRY</span></div><h3>Looking for a particular plant?</h3><p>Tell us the plant name or category, the quantity you need and where it will be delivered.</p><Link className="button button-dark full-button" to="/order">Fill in order enquiry <ArrowUpRight size={17}/></Link><a className="button button-outline full-button" href={url || '/order'} target={url ? '_blank' : undefined} rel={url ? 'noreferrer' : undefined}><MessageCircle size={17}/> {url ? 'Message on WhatsApp' : 'WhatsApp setup pending'}</a>{!url && <small>WhatsApp messaging becomes available after the nursery number is configured.</small>}</div></div></section>
    <section className="section-pad contact-map-section"><div className="container"><div className="section-heading"><div><span className="eyebrow">FIND OUR NURSERY</span><h2>Visit us in <em>Kadiyapulanka.</em></h2></div><p>{business.address}</p></div><div className="contact-map-frame"><iframe title="Sri Satyadeva Nursery location on Google Maps" src={`https://www.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" decoding="async" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/><a className="button button-dark contact-map-directions" href={mapUrl} target="_blank" rel="noreferrer"><MapPin size={16}/> Get directions <ArrowUpRight size={16}/></a></div></div></section>
  </>
}