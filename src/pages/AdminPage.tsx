import {
  BarChart3,
  EyeOff,
  LayoutDashboard,
  Megaphone,
  ShieldAlert,
  Trash2,
  UsersRound,
} from 'lucide-react'
import { useState } from 'react'
import {
  adminStats,
  adminUsers,
  ads,
  groups,
  memberships,
  reportedPosts,
} from '../data/mockData'
import type { Ad, AdminUser, Group, MembershipTier, ReportedPost } from '../types'
import { AppLogo } from '../components/AppLogo'

const adminSections = [
  { tab: 'Dashboard', slug: 'dashboard' },
  { tab: 'Brukere', slug: 'users' },
  { tab: 'Grupper', slug: 'groups' },
  { tab: 'Innlegg', slug: 'posts' },
  { tab: 'Annonser', slug: 'ads' },
] as const

type AdminTab = (typeof adminSections)[number]['tab']

interface AdminPageProps {
  path: string
  navigate: (path: string) => void
}

export function AdminPage({ path, navigate }: AdminPageProps) {
  const [notice, setNotice] = useState('')
  const activeTab = resolveAdminTab(path)

  return (
    <main className="admin-page">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <AppLogo />
          <div>
            <strong>Turmatch</strong>
            <span>Admin</span>
          </div>
        </div>
        <nav aria-label="Adminseksjoner">
          {adminSections.map(({ tab, slug }) => (
            <button
              className={activeTab === tab ? 'is-active' : ''}
              type="button"
              onClick={() => navigate(`/admin/${slug}`)}
              key={tab}
            >
              {tab}
            </button>
          ))}
        </nav>
      </aside>

      <section className="admin-content">
        <header className="admin-header">
          <div>
            <span className="eyebrow">Kontrollrom</span>
            <h1>{activeTab}</h1>
            {notice ? <p>{notice}</p> : null}
          </div>
          <button className="pill-button pill-button--primary" type="button" onClick={() => setNotice('Endringer lagret i mock-admin')}>
            Lagre endringer
          </button>
        </header>

        {activeTab === 'Dashboard' ? <Dashboard /> : null}
        {activeTab === 'Brukere' ? <UsersTable setNotice={setNotice} /> : null}
        {activeTab === 'Grupper' ? <GroupsTable setNotice={setNotice} /> : null}
        {activeTab === 'Innlegg' ? <PostsTable setNotice={setNotice} /> : null}
        {activeTab === 'Annonser' ? <AdsPanel setNotice={setNotice} /> : null}
      </section>
    </main>
  )
}

function resolveAdminTab(path: string): AdminTab {
  const slug = path.split('/')[2] || 'dashboard'
  return adminSections.find((section) => section.slug === slug)?.tab ?? 'Dashboard'
}

function Dashboard() {
  const stats = [
    ['Antall brukere', adminStats.users.toLocaleString('nb-NO'), UsersRound],
    ['Nye brukere siste 7 dager', adminStats.newUsers7Days.toLocaleString('nb-NO'), BarChart3],
    ['Antall grupper', adminStats.groups.toString(), LayoutDashboard],
    ['Antall matcher', adminStats.matches.toLocaleString('nb-NO'), UsersRound],
    ['Rapporterte brukere/innlegg', adminStats.reports.toString(), ShieldAlert],
    ['Aktive annonser', adminStats.activeAds.toString(), Megaphone],
  ] as const

  return (
    <>
      <div className="admin-stat-grid">
        {stats.map(([label, value, Icon]) => (
          <article className="admin-stat-card" key={label}>
            <span>
              <Icon size={19} />
            </span>
            <small>{label}</small>
            <strong>{value}</strong>
          </article>
        ))}
      </div>

      <section className="admin-panel">
        <div className="section-heading">
          <h2>Fordeling medlemskap</h2>
          <span>Mockdata</span>
        </div>
        <div className="membership-bars">
          {Object.entries(adminStats.membershipDistribution).map(([tier, value]) => (
            <div key={tier}>
              <span>{tier}</span>
              <b>{value}%</b>
              <i style={{ width: `${value}%` }} />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

function UsersTable({ setNotice }: { setNotice: (notice: string) => void }) {
  const [users, setUsers] = useState(adminUsers)

  const updateUser = (userId: string, updates: Partial<AdminUser>) => {
    setUsers((items) => items.map((user) => (user.id === userId ? { ...user, ...updates } : user)))
  }

  return (
    <section className="admin-panel">
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Navn</th>
              <th>E-post</th>
              <th>Medlemskap</th>
              <th>Status</th>
              <th>Opprettet</th>
              <th>Rapporter</th>
              <th>Handling</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <select
                    value={user.membership}
                    onChange={(event) => updateUser(user.id, { membership: event.target.value as MembershipTier })}
                    aria-label={`Endre medlemskap for ${user.name}`}
                  >
                    {Object.keys(memberships).map((tier) => (
                      <option key={tier}>{tier as MembershipTier}</option>
                    ))}
                  </select>
                </td>
                <td>
                  <span className={`status-pill ${user.status === 'Aktiv' ? 'is-active' : ''}`}>{user.status}</span>
                </td>
                <td>{user.createdAt}</td>
                <td>{user.reports}</td>
                <td className="action-cell">
                  <button
                    type="button"
                    onClick={() => {
                      updateUser(user.id, { status: user.status === 'Aktiv' ? 'Deaktivert' : 'Aktiv' })
                      setNotice(`${user.name} ble oppdatert`)
                    }}
                  >
                    {user.status === 'Aktiv' ? 'Deaktiver' : 'Aktiver'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUsers((items) => items.filter((item) => item.id !== user.id))
                      setNotice(`${user.name} ble slettet fra mocklisten`)
                    }}
                    aria-label={`Slett ${user.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function GroupsTable({ setNotice }: { setNotice: (notice: string) => void }) {
  const [adminGroups, setAdminGroups] = useState<Group[]>(groups)

  const updateGroup = (groupId: string, updates: Partial<Group>) => {
    setAdminGroups((items) => items.map((group) => (group.id === groupId ? { ...group, ...updates } : group)))
  }

  return (
    <section className="admin-panel">
      <div className="section-heading">
        <h2>Grupper</h2>
        <button
          type="button"
          onClick={() => {
            setAdminGroups((items) => [
              {
                ...groups[0],
                id: `new-${items.length}`,
                name: 'Ny testgruppe',
                category: 'Natur',
                memberCount: 0,
                members: '0 medlemmer',
                createdAt: '26.06.2026',
                status: 'Aktiv',
              },
              ...items,
            ])
            setNotice('Ny gruppe ble opprettet i mock-admin')
          }}
        >
          Opprett gruppe
        </button>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Gruppenavn</th>
              <th>Kategori</th>
              <th>Medlemmer</th>
              <th>Status</th>
              <th>Opprettet</th>
              <th>Handling</th>
            </tr>
          </thead>
          <tbody>
            {adminGroups.map((group) => (
              <tr key={group.id}>
                <td>{group.name}</td>
                <td>{group.category}</td>
                <td>{group.memberCount.toLocaleString('nb-NO')}</td>
                <td>
                  <span className={`status-pill ${group.status === 'Aktiv' ? 'is-active' : ''}`}>{group.status}</span>
                </td>
                <td>{group.createdAt}</td>
                <td className="action-cell">
                  <button type="button" onClick={() => setNotice(`${group.name} åpnet for redigering`)}>
                    Rediger
                  </button>
                  <button
                    type="button"
                    onClick={() => updateGroup(group.id, { status: group.status === 'Aktiv' ? 'Skjult' : 'Aktiv' })}
                    aria-label={`Skjul ${group.name}`}
                  >
                    <EyeOff size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAdminGroups((items) => items.filter((item) => item.id !== group.id))
                      setNotice(`${group.name} ble slettet`)
                    }}
                    aria-label={`Slett ${group.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function PostsTable({ setNotice }: { setNotice: (notice: string) => void }) {
  const [posts, setPosts] = useState(reportedPosts)

  const updatePost = (postId: string, updates: Partial<ReportedPost>) => {
    setPosts((items) => items.map((post) => (post.id === postId ? { ...post, ...updates } : post)))
  }

  return (
    <section className="admin-panel">
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Forfatter</th>
              <th>Gruppe</th>
              <th>Årsak</th>
              <th>Status</th>
              <th>Moderering</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>{post.author}</td>
                <td>{post.group}</td>
                <td>{post.reason}</td>
                <td>
                  <span className="status-pill">{post.status}</span>
                </td>
                <td className="action-cell">
                  <button type="button" onClick={() => updatePost(post.id, { status: 'Godkjent' })}>
                    Godkjenn
                  </button>
                  <button type="button" onClick={() => updatePost(post.id, { status: 'Skjult' })}>
                    Skjul
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPosts((items) => items.filter((item) => item.id !== post.id))
                      setNotice(`Innlegg fra ${post.author} ble slettet`)
                    }}
                  >
                    Slett
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function AdsPanel({ setNotice }: { setNotice: (notice: string) => void }) {
  const [adminAds, setAdminAds] = useState<Ad[]>(ads)
  const [title, setTitle] = useState('Ny kampanje')
  const [placement, setPlacement] = useState<Ad['placement']>('Utforsk')

  const createAd = () => {
    setAdminAds((items) => [
      {
        ...ads[0],
        id: `ad-${Date.now()}`,
        title,
        placement,
        status: 'Aktiv',
        description: 'Kort annonsetekst som passer i appfeeden.',
        startDate: '26.06.2026',
        endDate: '26.07.2026',
      },
      ...items,
    ])
    setNotice(`${title} ble opprettet`)
  }

  return (
    <div className="ads-admin-grid">
      <section className="admin-panel ad-form">
        <h2>Opprett annonse</h2>
        <label>
          Tittel
          <input value={title} onChange={(event) => setTitle(event.target.value)} />
        </label>
        <label>
          Beskrivelse
          <textarea defaultValue="Kort annonsetekst som passer i appfeeden." />
        </label>
        <label>
          Bilde
          <input defaultValue="https://example.com/bilde.jpg" />
        </label>
        <label>
          Lenke
          <input defaultValue="https://example.com" />
        </label>
        <div className="form-grid">
          <label>
            Startdato
            <input type="date" defaultValue="2026-06-26" />
          </label>
          <label>
            Sluttdato
            <input type="date" defaultValue="2026-07-26" />
          </label>
        </div>
        <div className="form-grid">
          <label>
            Status
            <select defaultValue="Aktiv">
              <option>Aktiv</option>
              <option>Inaktiv</option>
            </select>
          </label>
          <label>
            Plassering
            <select value={placement} onChange={(event) => setPlacement(event.target.value as Ad['placement'])}>
              <option>Profilkort</option>
              <option>Aktivitetsfeed</option>
              <option>Utforsk</option>
            </select>
          </label>
        </div>
        <button className="pill-button pill-button--primary" type="button" onClick={createAd}>
          Opprett annonse
        </button>
      </section>

      <section className="admin-panel">
        <div className="section-heading">
          <h2>Aktive plasseringer</h2>
          <span>{adminAds.length} annonser</span>
        </div>
        <div className="admin-ad-list">
          {adminAds.map((ad) => (
            <article key={ad.id}>
              <img src={ad.image} alt="" />
              <div>
                <strong>{ad.title}</strong>
                <span>{ad.placement}</span>
              </div>
              <button
                className={`status-pill ${ad.status === 'Aktiv' ? 'is-active' : ''}`}
                type="button"
                onClick={() =>
                  setAdminAds((items) =>
                    items.map((item) =>
                      item.id === ad.id ? { ...item, status: item.status === 'Aktiv' ? 'Inaktiv' : 'Aktiv' } : item,
                    ),
                  )
                }
              >
                {ad.status}
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
