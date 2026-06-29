import { ArrowLeft, LockKeyhole, LogIn, Mail } from 'lucide-react'
import { useState } from 'react'
import { useAppState } from '../state/useAppState'

interface LoginPageProps {
  navigate: (path: string) => void
}

export function LoginPage({ navigate }: LoginPageProps) {
  const { login } = useAppState()
  const [email, setEmail] = useState('julie@example.com')
  const [password, setPassword] = useState('turmatch2026')
  const [error, setError] = useState('')

  const submit = () => {
    if (login(email, password)) {
      navigate('/profile')
      return
    }

    setError('Fant ikke bruker, eller brukeren er deaktivert.')
  }

  return (
    <section className="screen">
      <header className="screen-header screen-header--inline">
        <button className="icon-button icon-button--flat" type="button" onClick={() => navigate('/profile')} aria-label="Tilbake">
          <ArrowLeft size={22} />
        </button>
        <div>
          <span className="eyebrow">Konto</span>
          <h1>Logg inn</h1>
        </div>
        <LogIn size={28} className="accent-icon" />
      </header>

      <form
        className="registration-form"
        onSubmit={(event) => {
          event.preventDefault()
          submit()
        }}
      >
        <label>
          E-post
          <span>
            <Mail size={17} />
            <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" />
          </span>
        </label>
        <label>
          Passord
          <span>
            <LockKeyhole size={17} />
            <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" />
          </span>
        </label>
        {error ? <p className="form-error">{error}</p> : null}
        <button className="pill-button pill-button--primary" type="submit">
          Logg inn
        </button>
        <button className="inline-link-button" type="button" onClick={() => navigate('/register')}>
          Opprett ny konto
        </button>
      </form>
    </section>
  )
}
