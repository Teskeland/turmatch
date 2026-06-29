import { Camera, ChevronRight, MapPin, Settings, ShieldCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { memberships } from '../data/mockData'
import { InterestTag } from '../components/InterestTag'
import type { MembershipTier } from '../types'
import { useAppState } from '../state/useAppState'

interface ProfilePageProps {
  navigate: (path: string) => void
}

export function ProfilePage({ navigate }: ProfilePageProps) {
  const {
    currentUser,
    currentProfile,
    updateCurrentUser,
    setCurrentMembership,
    logout,
    resetLocalData,
  } = useAppState()
  const [editing, setEditing] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [membership, setMembership] = useState<MembershipTier>(currentUser?.membership ?? 'Gratis')
  const [name, setName] = useState(currentUser?.name ?? '')
  const [bio, setBio] = useState(currentUser?.bio ?? '')
  const [photoNotice, setPhotoNotice] = useState('')

  useEffect(() => {
    setMembership(currentUser?.membership ?? 'Gratis')
    setName(currentUser?.name ?? '')
    setBio(currentUser?.bio ?? '')
  }, [currentUser])

  if (!currentUser || !currentProfile) {
    return (
      <section className="screen">
        <header className="screen-header">
          <div>
            <span className="eyebrow">Din konto</span>
            <h1>Profil</h1>
          </div>
        </header>
        <article className="empty-state-card">
          <Settings size={28} />
          <h2>Du er ikke logget inn</h2>
          <p>Registrer deg eller logg inn for å lagre profil, matcher og meldinger.</p>
          <button className="pill-button pill-button--primary" type="button" onClick={() => navigate('/register')}>
            Registrer deg
          </button>
        </article>
      </section>
    )
  }

  return (
    <section className="screen">
      <header className="screen-header screen-header--inline">
        <div>
          <span className="eyebrow">Din konto</span>
          <h1>Profil</h1>
        </div>
        <button
          className={`icon-button icon-button--subtle ${settingsOpen ? 'is-active' : ''}`}
          type="button"
          onClick={() => setSettingsOpen((visible) => !visible)}
          aria-label="Innstillinger"
        >
          <Settings size={21} />
        </button>
      </header>

      {settingsOpen ? (
        <div className="quick-panel">
          <button type="button">Synlighet</button>
          <button type="button">Varsler</button>
          <button type="button" onClick={() => navigate('/register')}>
            Registrering
          </button>
          <button
            type="button"
            onClick={() => {
              logout()
              navigate('/profile')
            }}
          >
            Logg ut
          </button>
          <button type="button" onClick={resetLocalData}>
            Nullstill data
          </button>
          <button type="button" onClick={() => navigate('/admin')}>
            Admin
          </button>
        </div>
      ) : null}

      <article className="profile-summary">
        <button
          className="profile-summary__photo"
          type="button"
          onClick={() => setPhotoNotice('Nytt bilde valgt i mockflyten')}
          aria-label="Bytt profilbilde"
        >
          <img src={currentUser.photo} alt="" />
          <span>
            <Camera size={17} />
          </span>
        </button>
        <div>
          <h2>
            {name}, {currentUser.age}
          </h2>
          <p>{bio}</p>
          <span>
            <MapPin size={15} />
            {currentUser.location}
          </span>
          {photoNotice ? <small className="inline-note">{photoNotice}</small> : null}
        </div>
      </article>

      {editing ? (
        <section className="edit-form">
          <label>
            Navn
            <input value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <label>
            Bio
            <textarea value={bio} onChange={(event) => setBio(event.target.value)} />
          </label>
          <button
            className="pill-button pill-button--primary"
            type="button"
            onClick={() => {
              updateCurrentUser({ name, bio })
              setEditing(false)
            }}
          >
            Lagre profil
          </button>
        </section>
      ) : null}

      <section className="edit-panel">
        <h2>Interesser</h2>
        <div className="interest-list">
          {currentProfile.interests.map((interest) => (
            <InterestTag interest={interest} key={interest.label} />
          ))}
        </div>
      </section>

      <section className="membership-panel">
        <div className="section-heading">
          <h2>Medlemskap</h2>
          <span>{membership}</span>
        </div>
        {Object.entries(memberships).map(([tier, plan]) => (
          <button
            className={`membership-card membership-card--${plan.tone} ${membership === tier ? 'is-active' : ''}`}
            type="button"
            onClick={() => {
              setMembership(tier as MembershipTier)
              setCurrentMembership(tier as MembershipTier)
            }}
            key={tier}
          >
            <div>
              <h3>{tier}</h3>
              <p>{plan.price}</p>
            </div>
            <ul>
              {plan.perks.slice(0, 3).map((perk) => (
                <li key={perk}>
                  <ShieldCheck size={14} />
                  {perk}
                </li>
              ))}
            </ul>
          </button>
        ))}
      </section>

      <button className="settings-row" type="button" onClick={() => setEditing((visible) => !visible)}>
        <span>{editing ? 'Lukk redigering' : 'Rediger profil og synlighet'}</span>
        <ChevronRight size={21} />
      </button>
    </section>
  )
}
