import { Link } from 'react-router-dom'
import { assetUrl } from '../utils/assets.js'
import { business } from '../config/business'

export default function Brand({ light = false, onClick }) {
  return (
    <Link
      to="/"
      className={`brand${light ? ' brand-light' : ''}`}
      onClick={onClick}
      aria-label={business.name}
    >
      <img className="brand-logo" src={assetUrl('/images/nursery-logo-new.webp')} alt="" />
      <span className="brand-copy">
        <strong>{business.name}</strong>
        <small>{business.nativeName}</small>
      </span>
    </Link>
  )
}
