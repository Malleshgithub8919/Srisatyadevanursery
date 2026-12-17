import { assetUrl } from '../utils/assets.js'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Globe2, Instagram, Facebook, Youtube, ArrowUpRight } from 'lucide-react'
import { business, getWhatsAppUrl } from '../config/business'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function Footer() {
  const whatsappUrl = getWhatsAppUrl(`Hello ${business.name}, I would like to enquire about your plants.`)

  return <footer className="site-footer">
    <div className="container footer-main">
      <div className="footer-brand">
        <Link to="/" className="brand brand-light" aria-label={business.name}>
          <img className="brand-logo" src={assetUrl("/images/nursery-logo-new.jpeg")} alt="" />
          <span className="brand-copy"><strong>{business.name}</strong><small>{business.nativeName}</small></span>
        </Link>
        <p className="footer-tagline">{business.tagline}</p>
        <div className="footer-socials">
          {business.socialLinks.instagram && <a href={business.socialLinks.instagram} aria-label="Instagram"><Instagram size={18}/></a>}
          {business.socialLinks.facebook && <a href={business.socialLinks.facebook} aria-label="Facebook"><Facebook size={18}/></a>}
          {business.socialLinks.youtube && <a href={business.socialLinks.youtube} aria-label="YouTube"><Youtube size={18}/></a>}
        </div>
      </div>
      <div className="footer-column"><h4>Explore</h4><Link to="/plants">Plant Collection</Link><Link to="/services">Nursery Services</Link><Link to="/gallery">Gallery</Link><Link to="/about">About Us</Link></div>
      <div className="footer-column"><h4>Customer Care</h4><Link to="/order">Order Enquiry</Link><Link to="/contact">Contact Us</Link><a href="#faq">FAQs</a></div>
      <div className="footer-contact footer-column">
        <h4>Our Contact</h4>
        <p><MapPin size={17}/><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`} target="_blank" rel="noreferrer">{business.address}</a></p>
        <p><Phone size={17}/><a href={`tel:${business.phoneNumber.replace(/[^\d+]/g, '')}`}>{business.phoneNumber}</a></p>
        <p><Mail size={17}/><a href={`mailto:${business.email}`}>{business.email}</a></p>
        <p><Globe2 size={17}/><a href={business.website} target="_blank" rel="noreferrer">{business.website.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a></p>
        <p className="footer-hours">{business.openingHours}</p>
        {whatsappUrl && <a className="footer-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon size={19}/> Chat with us on WhatsApp</a>}
        <Link className="footer-team-link" to="/contact">Talk to our team <ArrowUpRight size={16}/></Link>
      </div>
    </div>
  </footer>
}