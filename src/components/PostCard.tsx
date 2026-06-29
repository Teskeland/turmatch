import { Bookmark, Heart, MessageCircle, MoreHorizontal, Send } from 'lucide-react'
import { useState } from 'react'
import type { FeedPost } from '../types'
import { useAppState } from '../state/useAppState'

interface PostCardProps {
  post: FeedPost
}

export function PostCard({ post }: PostCardProps) {
  const { state, togglePostLike, togglePostSaved, reportPost } = useAppState()
  const [commenting, setCommenting] = useState(false)
  const [shared, setShared] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [reported, setReported] = useState(false)
  const liked = state.likedPostIds.includes(post.id)
  const saved = state.savedPostIds.includes(post.id)

  return (
    <article className="post-card">
      <header className="post-card__header">
        <img src={post.authorAvatar} alt="" />
        <div>
          <strong>{post.author}</strong>
          <span>
            i {post.group} · {post.time}
          </span>
        </div>
        <button
          className={`icon-button icon-button--flat ${menuOpen ? 'is-active' : ''}`}
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="Flere valg"
        >
          <MoreHorizontal size={19} />
        </button>
      </header>

      {menuOpen ? (
        <div className="post-menu">
          <button
            type="button"
            onClick={() => {
              reportPost(post.id, 'Rapportert fra feed')
              setReported(true)
              setMenuOpen(false)
            }}
          >
            Rapporter innlegg
          </button>
        </div>
      ) : null}

      <p>{post.text}</p>

      {post.images.length > 0 ? (
        <div className="post-gallery">
          {post.images.map((image, index) => (
            <img src={image} alt="" key={image} className={index === 0 ? 'is-large' : ''} />
          ))}
        </div>
      ) : null}

      <footer className="post-actions">
        <button
          className={liked ? 'is-active' : ''}
          type="button"
          onClick={() => togglePostLike(post.id)}
          aria-label="Lik innlegg"
        >
          <Heart size={21} fill="currentColor" />
          <span>{post.likes}</span>
        </button>
        <button type="button" onClick={() => setCommenting((value) => !value)} aria-label="Kommenter">
          <MessageCircle size={21} />
          <span>{post.comments + (commenting ? 1 : 0)}</span>
        </button>
        <button
          className={shared ? 'is-active' : ''}
          type="button"
          onClick={() => setShared((value) => !value)}
          aria-label="Del"
        >
          <Send size={20} />
        </button>
        <button
          className={saved ? 'is-active' : ''}
          type="button"
          onClick={() => togglePostSaved(post.id)}
          aria-label="Lagre"
        >
          <Bookmark size={21} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </footer>

      {commenting || shared || saved || reported ? (
        <div className="post-feedback">
          {reported
            ? 'Rapport sendt til admin'
            : commenting
              ? 'Kommentarfelt åpnet'
              : shared
                ? 'Delingsvalg valgt'
                : 'Innlegg lagret'}
        </div>
      ) : null}
    </article>
  )
}
