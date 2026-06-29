import {
  BadgeCheck,
  ChevronDown,
  Heart,
  Info,
  MapPin,
  Settings2,
  Sparkles,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { AdCard } from '../components/AdCard'
import { InterestTag } from '../components/InterestTag'
import { useAppState } from '../state/useAppState'

interface ForYouPageProps {
  navigate: (path: string) => void
}

export function ForYouPage({ navigate }: ForYouPageProps) {
  const { state, discoveryProfiles, likeProfile, skipProfile } = useAppState()
  const [profileIndex, setProfileIndex] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [showInfo, setShowInfo] = useState(false)
  const profiles = discoveryProfiles.length > 0 ? discoveryProfiles : []
  const profile = profiles[profileIndex % Math.max(profiles.length, 1)]

  useEffect(() => {
    if (!feedback) return

    const timeout = window.setTimeout(() => setFeedback(''), 1800)
    return () => window.clearTimeout(timeout)
  }, [feedback])

  const chooseProfile = (message: string) => {
    if (!profile) return
    setFeedback(message)
    setShowInfo(false)
    if (message === 'Hopper videre') {
      skipProfile(profile.id)
    } else {
      likeProfile(profile, message === 'Superlike sendt')
    }
    setProfileIndex(0)
  }

  return (
    <section className="screen screen--for-you">
      <header className="screen-header screen-header--inline">
        <button
          className={`icon-button icon-button--flat ${showFilters ? 'is-active' : ''}`}
          type="button"
          onClick={() => setShowFilters((visible) => !visible)}
          aria-label="Filtrer"
        >
          <Settings2 size={22} />
        </button>
        <button className="screen-title-button" type="button" onClick={() => setShowFilters((visible) => !visible)}>
          For deg <ChevronDown size={16} />
        </button>
        <button className="new-matches" type="button" onClick={() => navigate('/matches')}>
          <span>Nye matcher</span>
          <strong>{state.matches.length}</strong>
        </button>
      </header>

      {showFilters ? (
        <div className="quick-panel">
          <button type="button">0-5 km</button>
          <button type="button">Helgeturer</button>
          <button type="button">Verifiserte</button>
          <button type="button">Pluss+</button>
        </div>
      ) : null}

      {profile ? (
      <article className="profile-card">
        <img className="profile-card__image" src={profile.photo} alt="" />
        <div className="profile-card__distance">
          <MapPin size={14} />
          {profile.distance}
        </div>
        <button
          className={`profile-card__info icon-button icon-button--glass ${showInfo ? 'is-active' : ''}`}
          type="button"
          onClick={() => setShowInfo((visible) => !visible)}
          aria-label="Mer info"
        >
          <Info size={17} />
        </button>
        {showInfo ? (
          <div className="profile-insight">
            <strong>{profile.membership}</strong>
            <span>{profile.location}</span>
            <p>Høy match fordi dere deler flere interesser og er aktive i samme kategori.</p>
          </div>
        ) : null}
        <div className="profile-card__content">
          <h2>
            {profile.name}, {profile.age}
            {profile.verified ? <BadgeCheck size={21} fill="#3694ff" /> : null}
          </h2>
          <p>{profile.bio}</p>
          <h3>Felles interesser</h3>
          <div className="interest-list">
            {profile.interests.map((interest) => (
              <InterestTag interest={interest} key={interest.label} />
            ))}
          </div>
        </div>
      </article>
      ) : (
        <article className="empty-state-card">
          <Sparkles size={28} />
          <h2>Du har sett alle profilene</h2>
          <p>Nye profiler dukker opp her når flere registrerer seg eller matcher blir nullstilt.</p>
        </article>
      )}

      <div className="match-actions">
        <button className="round-action round-action--no" type="button" onClick={() => chooseProfile('Hopper videre')} aria-label="Nei">
          <X size={34} />
        </button>
        <button className="round-action round-action--like" type="button" onClick={() => chooseProfile('Lik sendt')} aria-label="Lik">
          <Heart size={39} fill="currentColor" />
        </button>
        <button className="round-action round-action--super" type="button" onClick={() => chooseProfile('Superlike sendt')} aria-label="Superlike">
          <Sparkles size={32} fill="currentColor" />
        </button>
      </div>

      {feedback ? <div className="action-toast">{feedback}</div> : null}

      <AdCard ad={state.ads[0]} compact />
    </section>
  )
}
