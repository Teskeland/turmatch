import { ExternalLink } from 'lucide-react'
import type { Ad } from '../types'

interface AdCardProps {
  ad: Ad
  compact?: boolean
}

export function AdCard({ ad, compact = false }: AdCardProps) {
  return (
    <article className={`ad-card ${compact ? 'ad-card--compact' : ''}`}>
      <img src={ad.image} alt="" />
      <div>
        <span className="eyebrow">Annonse</span>
        <h3>{ad.title}</h3>
        <p>{ad.description}</p>
      </div>
      <button className="icon-button icon-button--subtle" type="button" aria-label="Åpne annonse">
        <ExternalLink size={17} />
      </button>
    </article>
  )
}
