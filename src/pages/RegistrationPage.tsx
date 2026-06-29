import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  HeartHandshake,
  LockKeyhole,
  Mail,
  MapPin,
  ShieldCheck,
  UserPlus,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { memberships } from '../data/mockData'
import type { MembershipTier } from '../types'
import { useAppState } from '../state/useAppState'

interface RegistrationPageProps {
  navigate: (path: string) => void
}

const interestOptions = [
  'Friluftsliv',
  'Trening',
  'Foto',
  'Musikk',
  'Reise',
  'Gaming',
  'Mat',
  'Tech',
]

export function RegistrationPage({ navigate }: RegistrationPageProps) {
  const { registerUser } = useAppState()
  const [name, setName] = useState('Julie Nilsen')
  const [email, setEmail] = useState('julie@example.com')
  const [password, setPassword] = useState('turmatch2026')
  const [age, setAge] = useState('27')
  const [location, setLocation] = useState('Oslo')
  const [membership, setMembership] = useState<MembershipTier>('Gratis')
  const [interests, setInterests] = useState(['Friluftsliv', 'Foto', 'Reise'])
  const [accepted, setAccepted] = useState(true)
  const [submitted, setSubmitted] = useState(false)

  const canSubmit = useMemo(
    () => Boolean(name.trim() && email.includes('@') && password.length >= 8 && Number(age) >= 18 && accepted),
    [accepted, age, email, name, password],
  )

  const toggleInterest = (interest: string) => {
    setInterests((items) =>
      items.includes(interest) ? items.filter((item) => item !== interest) : [...items, interest],
    )
  }

  if (submitted) {
    return (
      <section className="screen">
        <header className="screen-header screen-header--inline">
          <button className="icon-button icon-button--flat" type="button" onClick={() => navigate('/profile')} aria-label="Tilbake">
            <ArrowLeft size={22} />
          </button>
          <div>
            <span className="eyebrow">Registrering</span>
            <h1>Konto opprettet</h1>
          </div>
          <CheckCircle2 size={29} className="accent-icon" />
        </header>

        <article className="success-panel">
          <span>
            <HeartHandshake size={34} />
          </span>
          <h2>Velkommen til Turmatch, {name.split(' ')[0]}</h2>
          <p>
            Profilen din er klar som mockdata. Nå kan du teste matching, grupper, meldinger og profilflyten som en ny bruker.
          </p>
          <div className="registration-summary">
            <b>{membership}</b>
            <small>{interests.join(' · ')}</small>
          </div>
          <button className="pill-button pill-button--primary" type="button" onClick={() => navigate('/for-deg')}>
            Start matching
          </button>
        </article>
      </section>
    )
  }

  return (
    <section className="screen">
      <header className="screen-header screen-header--inline">
        <button className="icon-button icon-button--flat" type="button" onClick={() => navigate('/profile')} aria-label="Tilbake">
          <ArrowLeft size={22} />
        </button>
        <div>
          <span className="eyebrow">Ny bruker</span>
          <h1>Registrer deg</h1>
        </div>
        <UserPlus size={28} className="accent-icon" />
      </header>

      <form
        className="registration-form"
        onSubmit={(event) => {
          event.preventDefault()
          if (canSubmit) {
            registerUser({
              name,
              email,
              password,
              age: Number(age),
              location,
              interests,
              membership,
            })
            setSubmitted(true)
          }
        }}
      >
        <label>
          Navn
          <span>
            <UserPlus size={17} />
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Fullt navn" />
          </span>
        </label>

        <label>
          E-post
          <span>
            <Mail size={17} />
            <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="deg@example.com" />
          </span>
        </label>

        <label>
          Passord
          <span>
            <LockKeyhole size={17} />
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              placeholder="Minst 8 tegn"
            />
          </span>
        </label>

        <div className="registration-grid">
          <label>
            Alder
            <span>
              <CalendarDays size={17} />
              <input value={age} onChange={(event) => setAge(event.target.value)} inputMode="numeric" />
            </span>
          </label>
          <label>
            Sted
            <span>
              <MapPin size={17} />
              <input value={location} onChange={(event) => setLocation(event.target.value)} />
            </span>
          </label>
        </div>

        <fieldset>
          <legend>Interesser</legend>
          <div className="choice-grid">
            {interestOptions.map((interest) => (
              <button
                className={interests.includes(interest) ? 'is-active' : ''}
                type="button"
                onClick={() => toggleInterest(interest)}
                key={interest}
              >
                {interest}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Medlemskap</legend>
          <div className="plan-choice-grid">
            {Object.entries(memberships).map(([tier, plan]) => (
              <button
                className={membership === tier ? 'is-active' : ''}
                type="button"
                onClick={() => setMembership(tier as MembershipTier)}
                key={tier}
              >
                <strong>{tier}</strong>
                <span>{plan.price}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <label className="consent-row">
          <input checked={accepted} onChange={(event) => setAccepted(event.target.checked)} type="checkbox" />
          <span>
            <ShieldCheck size={17} />
            Jeg godtar vilkår og personvern for denne prototypen.
          </span>
        </label>

        <button className="pill-button pill-button--primary" type="submit" disabled={!canSubmit}>
          Opprett konto
        </button>
        <button className="inline-link-button" type="button" onClick={() => navigate('/login')}>
          Jeg har allerede konto
        </button>
      </form>
    </section>
  )
}
