import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { business, getWhatsAppUrl } from '../config/business'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function WhatsAppButton() {
  const { pathname } = useLocation()
  const [heroVisible, setHeroVisible] = useState(false)
  const url = getWhatsAppUrl(`Hello ${business.name}, I would like to enquire about your plants.`)

  useEffect(() => {
    const hero = document.querySelector('.hero')
    if (!hero) {
      setHeroVisible(false)
      return undefined
    }

    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting))
    observer.observe(hero)
    return () => observer.disconnect()
  }, [pathname])

  if (heroVisible) return null

  return (
    <>
      <a
        className="floating-call"
        href={`tel:${business.phoneNumber.replace(/[^\d+]/g, '')}`}
        aria-label={`Call ${business.name}`}
        title={`Call ${business.phoneNumber}`}
      >
        <Phone size={24} />
      </a>
      <a
        className="floating-whatsapp whatsapp-icon-only"
        href={url || '/contact'}
        target={url ? '_blank' : undefined}
        rel={url ? 'noreferrer' : undefined}
        aria-label="Contact nursery on WhatsApp"
        title="WhatsApp enquiry"
      >
        <WhatsAppIcon size={28} />
        <span>{url ? 'Chat with us' : 'Contact us'}</span>
      </a>
    </>
  )
}