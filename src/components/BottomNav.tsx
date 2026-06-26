import { Bell, Compass, HeartHandshake, MessageCircle, UserRound } from 'lucide-react'
import type { AppRoute } from '../types'

interface BottomNavProps {
  activeRoute: AppRoute
  navigate: (path: string) => void
}

const navItems: Array<{
  label: string
  route: AppRoute
  Icon: typeof HeartHandshake
}> = [
  { label: 'For deg', route: '/for-deg', Icon: HeartHandshake },
  { label: 'Utforsk', route: '/explore', Icon: Compass },
  { label: 'Meldinger', route: '/messages', Icon: MessageCircle },
  { label: 'Varsler', route: '/notifications', Icon: Bell },
  { label: 'Profil', route: '/profile', Icon: UserRound },
]

export function BottomNav({ activeRoute, navigate }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Hovednavigasjon">
      {navItems.map(({ label, route, Icon }) => {
        const isActive = activeRoute === route

        return (
          <button
            className={`bottom-nav__item ${isActive ? 'is-active' : ''}`}
            type="button"
            onClick={() => navigate(route)}
            key={route}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon size={22} />
            <span>{label}</span>
          </button>
        )
      })}
    </nav>
  )
}
