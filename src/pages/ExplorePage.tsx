import { ChevronRight, Search, UsersRound } from 'lucide-react'
import { useMemo, useState } from 'react'
import { AdCard } from '../components/AdCard'
import { GroupCard } from '../components/GroupCard'
import { useAppState } from '../state/useAppState'

interface ExplorePageProps {
  navigate: (path: string) => void
}

const filters = ['Grupper', 'Alle', 'Natur', 'Sport', 'Kreativt', 'Tech', 'Mat']

export function ExplorePage({ navigate }: ExplorePageProps) {
  const { state } = useAppState()
  const [activeFilter, setActiveFilter] = useState('Grupper')
  const [query, setQuery] = useState('')

  const visibleGroups = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim()

    return state.groups.filter((group) => {
      const matchesFilter =
        activeFilter === 'Grupper' || activeFilter === 'Alle' || group.category === activeFilter
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${group.name} ${group.category}`.toLowerCase().includes(normalizedQuery)

      return matchesFilter && matchesQuery
    })
  }, [activeFilter, query, state.groups])

  return (
    <section className="screen">
      <header className="screen-header">
        <div>
          <span className="eyebrow">Oppdag fellesskap</span>
          <h1>Utforsk</h1>
        </div>
        <label className="search-field">
          <Search size={19} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Søk grupper"
            aria-label="Søk grupper"
          />
        </label>
      </header>

      <div className="filter-row" role="list" aria-label="Filtre">
        {filters.map((filter) => (
          <button
            className={activeFilter === filter ? 'is-active' : ''}
            type="button"
            onClick={() => setActiveFilter(filter)}
            key={filter}
          >
            {filter === 'Grupper' ? <UsersRound size={16} /> : null}
            {filter}
          </button>
        ))}
      </div>

      <div className="section-heading">
        <h2>Populære grupper</h2>
        <button
          type="button"
          onClick={() => {
            setActiveFilter('Alle')
            setQuery('')
          }}
        >
          Se alle
        </button>
      </div>

      <div className="group-grid">
        {visibleGroups.map((group) => (
          <GroupCard group={group} onOpen={(groupId) => navigate(`/group/${groupId}`)} key={group.id} />
        ))}
      </div>

      <AdCard ad={state.ads[1] ?? state.ads[0]} compact />

      <button className="create-group-card" type="button" onClick={() => navigate('/groups/new')}>
        <span className="create-group-card__icon">
          <UsersRound size={25} />
        </span>
        <span>
          <strong>Start din egen gruppe</strong>
          <small>Samle folk rundt det du brenner for.</small>
        </span>
        <ChevronRight size={23} />
      </button>
    </section>
  )
}
