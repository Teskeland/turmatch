import { ArrowLeft, CalendarDays, Camera, Check, MoreHorizontal, Send } from 'lucide-react'
import { useState } from 'react'
import { AdCard } from '../components/AdCard'
import { AvatarStack } from '../components/AvatarStack'
import { PostCard } from '../components/PostCard'
import { useAppState } from '../state/useAppState'

interface GroupPageProps {
  groupId: string
  navigate: (path: string) => void
}

const tabs = ['Aktivitet', 'Om', 'Arrangementer']
const events = [
  ['Soloppgangstur', 'Søndag 07:30', 'Gaustatoppen · 42 påmeldte'],
  ['Kveldsvandring', 'Onsdag 18:00', 'Sognsvann · 18 påmeldte'],
  ['Helg med overnatting', '12.-14. juli', 'Jotunheimen · 9 ledige plasser'],
]

export function GroupPage({ groupId, navigate }: GroupPageProps) {
  const { state, currentUser, toggleJoinGroup, addPostComment, createPost } = useAppState()
  const [activeTab, setActiveTab] = useState('Aktivitet')
  const [menuOpen, setMenuOpen] = useState(false)
  const [comment, setComment] = useState('')
  const [postText, setPostText] = useState('')
  const [localComments, setLocalComments] = useState<string[]>([])
  const group = state.groups.find((item) => item.id === groupId) ?? state.groups[0]
  const joined = state.joinedGroupIds.includes(group.id)
  const groupPosts = state.posts.filter((post) => post.group === group.name || group.id === 'fjellturer')

  const submitComment = () => {
    if (!comment.trim()) return
    setLocalComments((items) => [comment.trim(), ...items])
    addPostComment(groupPosts[0]?.id ?? state.posts[0]?.id, comment)
    setComment('')
  }

  return (
    <section className="screen screen--group">
      <header className="group-hero">
        <img src={group.image} alt="" />
        <div className="group-hero__shade" />
        <div className="group-hero__top">
          <button className="icon-button icon-button--glass" type="button" onClick={() => navigate('/explore')} aria-label="Tilbake">
            <ArrowLeft size={22} />
          </button>
          <button className="pill-button pill-button--primary" type="button" onClick={() => toggleJoinGroup(group.id)}>
            {joined ? (
              <>
                <Check size={16} /> Medlem
              </>
            ) : (
              'Bli med'
            )}
          </button>
          <button className={`icon-button icon-button--glass ${menuOpen ? 'is-active' : ''}`} type="button" onClick={() => setMenuOpen((value) => !value)} aria-label="Meny">
            <MoreHorizontal size={21} />
          </button>
        </div>
        <div className="group-hero__content">
          <h1>{group.name}</h1>
          <div>
            <AvatarStack avatars={group.avatars} size="md" />
            <span>{group.members}</span>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="quick-panel quick-panel--inset">
          <button type="button">Del gruppe</button>
          <button type="button">Inviter venner</button>
          <button type="button">Rapporter</button>
        </div>
      ) : null}

      <div className="tab-row">
        {tabs.map((tab) => (
          <button
            className={activeTab === tab ? 'is-active' : ''}
            type="button"
            onClick={() => setActiveTab(tab)}
            key={tab}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Aktivitet' ? (
        <div className="feed-stack">
          <article className="composer-card">
            <img src={currentUser?.photo ?? group.avatars[0]} alt="" />
            <div>
              <textarea
                value={postText}
                onChange={(event) => setPostText(event.target.value)}
                placeholder={currentUser ? `Del noe i ${group.name}` : 'Logg inn for å publisere'}
                disabled={!currentUser}
              />
              <div>
                <button type="button">Bilde</button>
                <button
                  className="pill-button pill-button--primary"
                  type="button"
                  disabled={!currentUser || !postText.trim()}
                  onClick={() => {
                    createPost({ groupId: group.id, text: postText })
                    setPostText('')
                  }}
                >
                  Publiser
                </button>
              </div>
            </div>
          </article>
          <PostCard post={groupPosts[0] ?? state.posts[0]} />
          <AdCard ad={state.ads[2] ?? state.ads[0]} />
          {groupPosts.slice(1).map((post) => (
            <PostCard post={post} key={post.id} />
          ))}
          {localComments.map((item) => (
            <article className="local-comment" key={item}>
              <AvatarStack avatars={group.avatars.slice(0, 1)} />
              <p>{item}</p>
            </article>
          ))}
          <label className="comment-field">
            <img src={group.avatars[1]} alt="" />
            <input
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Skriv en kommentar ..."
              aria-label="Skriv en kommentar"
            />
            <Camera size={18} />
            <button type="button" onClick={submitComment} aria-label="Send kommentar">
              <Send size={18} />
            </button>
          </label>
        </div>
      ) : null}

      {activeTab === 'Om' ? (
        <div className="info-panel">
          <h2>Om gruppen</h2>
          <p>
            Et varmt fellesskap for folk som vil ut på små og store turer sammen, dele tips og finne turvenner i nærheten.
          </p>
          <div className="metric-grid">
            <span>
              <strong>{group.members}</strong>
              medlemmer
            </span>
            <span>
              <strong>{group.category}</strong>
              kategori
            </span>
          </div>
        </div>
      ) : null}

      {activeTab === 'Arrangementer' ? (
        <div className="event-stack">
          {events.map(([title, time, place]) => (
            <article className="event-card" key={title}>
              <span>
                <CalendarDays size={20} />
              </span>
              <div>
                <h2>{title}</h2>
                <p>{time}</p>
                <small>{place}</small>
              </div>
              <button type="button">Meld meg på</button>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  )
}
