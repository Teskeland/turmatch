import { Send } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAppState } from '../state/useAppState'

interface MessagesPageProps {
  path: string
  navigate: (path: string) => void
}

export function MessagesPage({ path, navigate }: MessagesPageProps) {
  const { state, sendMessage, markConversationRead } = useAppState()
  const routeId = path.replace('/messages/', '')
  const initialId = routeId && routeId !== '/messages' ? routeId : state.conversations[0].id
  const [selectedId, setSelectedId] = useState(initialId)
  const [draft, setDraft] = useState('')

  useEffect(() => {
    if (routeId && routeId !== '/messages') {
      setSelectedId(routeId)
      markConversationRead(routeId)
    }
  }, [markConversationRead, routeId])

  const selected = state.conversations.find((conversation) => conversation.id === selectedId) ?? state.conversations[0]

  const sendDraft = () => {
    if (!draft.trim()) return
    sendMessage(selected.id, draft)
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
        {state.conversations.map((conversation) => (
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
              {conversation.unread > 0 && selected?.id !== conversation.id ? <b>{conversation.unread}</b> : null}
            </span>
          </button>
        ))}
      </div>

      <article className="chat-panel">
        <header>
          <img src={selected?.avatar} alt="" />
          <div>
            <h2>{selected?.name}</h2>
            <span>Matcher på felles interesser</span>
          </div>
        </header>
        <div className="chat-bubbles">
          {selected?.messages.map((message) => (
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
              if (event.key === 'Enter') sendDraft()
            }}
            placeholder="Skriv en melding ..."
            aria-label="Skriv en melding"
          />
          <button type="button" onClick={sendDraft} aria-label="Send melding">
            <Send size={18} />
          </button>
        </label>
      </article>
    </section>
  )
}
