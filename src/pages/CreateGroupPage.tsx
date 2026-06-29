import { ArrowLeft, CheckCircle2, Image, UsersRound } from 'lucide-react'
import { useState } from 'react'
import { memberAvatars } from '../data/mockData'
import { AvatarStack } from '../components/AvatarStack'
import { useAppState } from '../state/useAppState'

interface CreateGroupPageProps {
  navigate: (path: string) => void
}

const categories = ['Natur', 'Sport', 'Kreativt', 'Tech', 'Mat']

export function CreateGroupPage({ navigate }: CreateGroupPageProps) {
  const { createGroup } = useAppState()
  const [name, setName] = useState('Kveldsturer i Oslo')
  const [category, setCategory] = useState('Natur')
  const [description, setDescription] = useState('For folk som vil møtes etter jobb, ta små turer og bli kjent uten at det må planlegges i ukevis.')
  const [created, setCreated] = useState(false)
  const [createdGroupId, setCreatedGroupId] = useState('')

  return (
    <section className="screen">
      <header className="screen-header screen-header--inline">
        <button className="icon-button icon-button--flat" type="button" onClick={() => navigate('/explore')} aria-label="Tilbake">
          <ArrowLeft size={22} />
        </button>
        <div>
          <span className="eyebrow">Ny gruppe</span>
          <h1>Start gruppe</h1>
        </div>
        <UsersRound size={27} className="accent-icon" />
      </header>

      <section className="create-form-panel">
        <label>
          Gruppenavn
          <input value={name} onChange={(event) => setName(event.target.value)} />
        </label>

        <label>
          Kategori
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>

        <label>
          Kort beskrivelse
          <textarea value={description} onChange={(event) => setDescription(event.target.value)} />
        </label>

        <button className="upload-card" type="button">
          <Image size={22} />
          <span>
            <strong>Legg til gruppebilde</strong>
            <small>Mock-opplasting for prototypen</small>
          </span>
        </button>

        <button
          className="pill-button pill-button--primary"
          type="button"
          onClick={() => {
            const group = createGroup({ name, category, description })
            setCreatedGroupId(group.id)
            setCreated(true)
          }}
        >
          Opprett gruppe
        </button>
      </section>

      <article className="created-preview">
        <div>
          <span className="created-preview__icon">
            {created ? <CheckCircle2 size={22} /> : <UsersRound size={22} />}
          </span>
          <div>
            <h2>{created ? 'Gruppen er klar' : 'Forhåndsvisning'}</h2>
            <p>
              {name || 'Navn på gruppe'} · {category}
            </p>
          </div>
        </div>
        <AvatarStack avatars={memberAvatars} size="md" />
        {created ? (
          <button className="settings-row" type="button" onClick={() => navigate(`/group/${createdGroupId}`)}>
            Åpne gruppe
          </button>
        ) : null}
      </article>
    </section>
  )
}
