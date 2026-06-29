import { Compass, LogIn, ShieldCheck, Sparkles, UserPlus } from 'lucide-react'
import { AppLogo } from '../components/AppLogo'
import { useAppState } from '../state/useAppState'

interface WelcomePageProps {
  navigate: (path: string) => void
}

export function WelcomePage({ navigate }: WelcomePageProps) {
  const { currentUser } = useAppState()

  return (
    <section className="screen welcome-screen">
      <div className="welcome-screen__brand">
        <AppLogo />
        <span>Turmatch</span>
      </div>

      <div className="welcome-hero">
        <span className="welcome-hero__icon">
          <Sparkles size={24} />
        </span>
        <h1>Finn mennesker. Del interesser. Skap ekte forbindelser.</h1>
        <p>Oppdag personer og fellesskap som matcher turer, trening, foto, mat og alt du liker å gjøre.</p>
      </div>

      <div className="welcome-actions" aria-label="Kom i gang">
        <button className="welcome-action welcome-action--primary" type="button" onClick={() => navigate('/register')}>
          <UserPlus size={20} />
          <span>
            <strong>Registrer deg</strong>
            <small>Lag profil og velg interesser</small>
          </span>
        </button>
        <button className="welcome-action" type="button" onClick={() => navigate('/login')}>
          <LogIn size={20} />
          <span>
            <strong>Logg inn</strong>
            <small>Fortsett med en eksisterende konto</small>
          </span>
        </button>
        {currentUser ? (
          <button className="welcome-action" type="button" onClick={() => navigate('/for-deg')}>
            <Compass size={20} />
            <span>
              <strong>Fortsett som {currentUser.name.split(' ')[0]}</strong>
              <small>Gå rett til matching</small>
            </span>
          </button>
        ) : null}
      </div>

      <div className="welcome-note">
        <ShieldCheck size={17} />
        <span>Demoen lagrer testdata lokalt i nettleseren din.</span>
      </div>
    </section>
  )
}
