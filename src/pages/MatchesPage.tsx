import { MessageCircle, Sparkles } from 'lucide-react'
import { useAppState } from '../state/useAppState'

interface MatchesPageProps {
  navigate: (path: string) => void
}

export function MatchesPage({ navigate }: MatchesPageProps) {
  const { state } = useAppState()
  return (
    <section className="screen">
      <header className="screen-header">
        <div>
          <span className="eyebrow">Nye forbindelser</span>
          <h1>Matcher</h1>
        </div>
        <Sparkles size={28} className="accent-icon" />
      </header>

      <div className="list-stack">
        {state.matches.map((match) => (
          <article className="match-row" key={match.id}>
            <img src={match.avatar} alt="" />
            <div>
              <h2>{match.name}</h2>
              <p>{match.interests.join(' · ')}</p>
              <span>{match.lastActive}</span>
            </div>
            <button
              className="icon-button icon-button--gradient"
              type="button"
              onClick={() => navigate(`/messages/${match.conversationId}`)}
              aria-label={`Start samtale med ${match.name}`}
            >
              <MessageCircle size={20} />
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
