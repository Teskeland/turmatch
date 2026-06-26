import { Send } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { conversations } from '../data/mockData'

interface MessagesPageProps {
  path: string
  navigate: (path: string) => void
}

export function MessagesPage({ path, navigate }: MessagesPageProps) {
  const routeId = path.replace('/messages/', '')
  const initialId = routeId && routeId !== '/messages' ? routeId : conversations[0].id
  const [selectedId, setSelectedId] = useState(initialId)
  const [draft, setDraft] = useState('')
  const [sentMessages, setSentMessages] = useState<Record<string, string[]>>({})

  useEffect(() => {
    if (routeId && routeId !== '/messages') {
      setSelectedId(routeId)
    }
  }, [routeId])

  const selected = conversations.find((conversation) => conversation.id === selectedId) ?? conversations[0]
  const visibleMessages = useMemo(
    () => [...selected.messages, ...(sentMessages[selected.id] ?? []).map((text, index) => ({ id: `local-${index}-${text}`, from: 'me' as const, text }))],
    [selected, sentMessages],
  )

  const sendMessage = () => {
    if (!draft.trim()) return
    setSentMessages((items) => ({
      ...items,
      [selected.id]: [...(items[selected.id] ?? []), draft.trim()],
    }))
    setDraft('')
  }

  return (
    <section className="screen">
      <header className="screen-header">
        <div>
          <span className="eyebrow">Samtaler</span>
          <h1>Meldinger</h1>
        </div>
      </header>

      <div className="conversation-list">
        {conversations.map((conversation) => (
          <button
            className={`conversation-row ${selected.id === conversation.id ? 'is-active' : ''}`}
            type="button"
            onClick={() => navigate(`/messages/${conversation.id}`)}
            key={conversation.id}
          >
            <img src={conversation.avatar} alt="" />
            <span>
              <strong>{conversation.name}</strong>
              <small>{conversation.lastMessage}</small>
            </span>
            <span className="conversation-row__meta">
              <small>{conversation.time}</small>
              {conversation.unread > 0 && selected.id !== conversation.id ? <b>{conversation.unread}</b> : null}
            </span>
          </button>
        ))}
      </div>

      <article className="chat-panel">
        <header>
          <img src={selected.avatar} alt="" />
          <div>
            <h2>{selected.name}</h2>
            <span>Matcher på felles interesser</span>
          </div>
        </header>
        <div className="chat-bubbles">
          {visibleMessages.map((message) => (
            <p className={message.from === 'me' ? 'is-me' : ''} key={message.id}>
              {message.text}
            </p>
          ))}
        </div>
        <label className="message-input">
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') sendMessage()
            }}
            placeholder="Skriv en melding ..."
            aria-label="Skriv en melding"
          />
          <button type="button" onClick={sendMessage} aria-label="Send melding">
            <Send size={18} />
          </button>
        </label>
      </article>
    </section>
  )
}
