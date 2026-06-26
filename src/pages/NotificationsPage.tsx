import { Bell, CalendarDays, Heart, MessageCircle, UsersRound } from 'lucide-react'
import { useState } from 'react'
import { notifications } from '../data/mockData'

interface NotificationsPageProps {
  navigate: (path: string) => void
}

const icons = {
  match: Heart,
  comment: MessageCircle,
  like: Heart,
  invite: UsersRound,
  event: CalendarDays,
}

const routes = {
  match: '/matches',
  comment: '/group/fjellturer',
  like: '/group/fjellturer',
  invite: '/group/helgeturer',
  event: '/group/fjellturer',
}

export function NotificationsPage({ navigate }: NotificationsPageProps) {
  const [readIds, setReadIds] = useState<string[]>([])

  return (
    <section className="screen">
      <header className="screen-header">
        <div>
          <span className="eyebrow">Siste nytt</span>
          <h1>Varsler</h1>
        </div>
        <Bell size={27} className="accent-icon" />
      </header>

      <div className="list-stack">
        {notifications.map((notification) => {
          const Icon = icons[notification.type]
          const isUnread = notification.unread && !readIds.includes(notification.id)

          return (
            <button
              className={`notification-row ${isUnread ? 'is-unread' : ''}`}
              type="button"
              onClick={() => {
                setReadIds((ids) => [...ids, notification.id])
                navigate(routes[notification.type])
              }}
              key={notification.id}
            >
              <span className="notification-row__icon">
                <Icon size={20} fill={notification.type === 'like' || notification.type === 'match' ? 'currentColor' : 'none'} />
              </span>
              <div>
                <h2>{notification.title}</h2>
                <p>{notification.body}</p>
              </div>
              <time>{notification.time}</time>
            </button>
          )
        })}
      </div>
    </section>
  )
}
