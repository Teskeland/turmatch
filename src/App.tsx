import { useEffect, useMemo, useState, type ReactNode } from 'react'
import './App.css'
import { AppLogo } from './components/AppLogo'
import { BottomNav } from './components/BottomNav'
import { StatusBar } from './components/StatusBar'
import { AdminPage } from './pages/AdminPage'
import { CreateGroupPage } from './pages/CreateGroupPage'
import { ExplorePage } from './pages/ExplorePage'
import { ForYouPage } from './pages/ForYouPage'
import { GroupPage } from './pages/GroupPage'
import { LoginPage } from './pages/LoginPage'
import { MatchesPage } from './pages/MatchesPage'
import { MessagesPage } from './pages/MessagesPage'
import { NotificationsPage } from './pages/NotificationsPage'
import { ProfilePage } from './pages/ProfilePage'
import { RegistrationPage } from './pages/RegistrationPage'
import { useAppState } from './state/useAppState'
import type { AppRoute } from './types'

const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')

function stripBasePath(pathname: string) {
  if (basePath && basePath !== '/' && pathname.startsWith(basePath)) {
    return pathname.slice(basePath.length) || '/'
  }

  return pathname
}

function toBrowserPath(pathname: string) {
  if (!basePath || basePath === '/') return pathname
  return `${basePath}${pathname === '/' ? '' : pathname}`
}

function normalizePath(pathname: string) {
  const appPath = stripBasePath(pathname)
  if (appPath === '/') return '/for-deg'
  return appPath
}

function App() {
  const { currentUser } = useAppState()
  const [path, setPath] = useState(() => normalizePath(window.location.pathname))

  useEffect(() => {
    const handlePopState = () => setPath(normalizePath(window.location.pathname))
    window.addEventListener('popstate', handlePopState)

    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (nextPath: string) => {
    window.history.pushState({}, '', toBrowserPath(nextPath))
    setPath(normalizePath(nextPath))
    document.querySelector('.phone-screen')?.scrollTo({ top: 0, behavior: 'smooth' })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (path.startsWith('/admin')) {
    if (!currentUser) {
      return (
        <Prototype path="/login" navigate={navigate}>
          <LoginPage navigate={navigate} />
        </Prototype>
      )
    }

    if (!currentUser.isAdmin) {
      return <AdminDenied navigate={navigate} />
    }

    return <AdminPage path={path} navigate={navigate} />
  }

  return <Prototype path={path} navigate={navigate} />
}

interface PrototypeProps {
  path: string
  navigate: (path: string) => void
  children?: ReactNode
}

function Prototype({ path, navigate, children }: PrototypeProps) {
  const activeRoute = useMemo<AppRoute>(() => {
    if (path.startsWith('/explore') || path.startsWith('/group') || path.startsWith('/groups')) return '/explore'
    if (path.startsWith('/messages')) return '/messages'
    if (path.startsWith('/notifications')) return '/notifications'
    if (path.startsWith('/profile') || path.startsWith('/register') || path.startsWith('/login')) return '/profile'
    return '/for-deg'
  }, [path])

  return (
    <main className="prototype-page">
      <header className="landing-header">
        <AppLogo />
        <div>
          <h1>
            Finn mennesker. Del interesser. Skap <span>ekte forbindelser.</span>
          </h1>
          <p>Oppdag personer og fellesskap som matcher dine interesser.</p>
          <div className="landing-actions">
            <button className="pill-button pill-button--primary" type="button" onClick={() => navigate('/register')}>
              Registrer deg
            </button>
            <button className="pill-button pill-button--ghost" type="button" onClick={() => navigate('/login')}>
              Logg inn
            </button>
            <button className="pill-button pill-button--ghost" type="button" onClick={() => navigate('/admin')}>
              Admin
            </button>
          </div>
        </div>
      </header>

      <section className="phone-shell" aria-label="Turmatch prototype">
        <div className="phone-screen">
          <StatusBar />
          {children ?? <RenderRoute path={path} navigate={navigate} />}
          <BottomNav activeRoute={activeRoute} navigate={navigate} />
        </div>
      </section>
    </main>
  )
}

function AdminDenied({ navigate }: { navigate: (path: string) => void }) {
  return (
    <main className="prototype-page">
      <section className="phone-shell" aria-label="Turmatch tilgang">
        <div className="phone-screen">
          <StatusBar />
          <section className="screen">
            <article className="empty-state-card">
              <AppLogo />
              <h2>Kun administrator</h2>
              <p>Denne siden krever admin-tilgang. Bytt til adminbruker eller gå tilbake til appen.</p>
              <button className="pill-button pill-button--primary" type="button" onClick={() => navigate('/for-deg')}>
                Til appen
              </button>
            </article>
          </section>
          <BottomNav activeRoute="/profile" navigate={navigate} />
        </div>
      </section>
    </main>
  )
}

function RenderRoute({ path, navigate }: PrototypeProps) {
  if (path.startsWith('/groups/new')) {
    return <CreateGroupPage navigate={navigate} />
  }

  if (path.startsWith('/group/')) {
    return <GroupPage groupId={path.replace('/group/', '')} navigate={navigate} />
  }

  if (path.startsWith('/matches')) return <MatchesPage navigate={navigate} />
  if (path.startsWith('/explore')) return <ExplorePage navigate={navigate} />
  if (path.startsWith('/messages')) return <MessagesPage path={path} navigate={navigate} />
  if (path.startsWith('/notifications')) return <NotificationsPage navigate={navigate} />
  if (path.startsWith('/profile')) return <ProfilePage navigate={navigate} />
  if (path.startsWith('/register')) return <RegistrationPage navigate={navigate} />
  if (path.startsWith('/login')) return <LoginPage navigate={navigate} />

  return <ForYouPage navigate={navigate} />
}

export default App
