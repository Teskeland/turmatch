import {
  BadgeCheck,
  Camera,
  Dumbbell,
  Gamepad2,
  Music2,
  Plane,
  Trees,
} from 'lucide-react'
import type {
  Ad,
  AdminUser,
  Conversation,
  FeedPost,
  Group,
  Match,
  MembershipTier,
  NotificationItem,
  Profile,
  ReportedPost,
} from '../types'

const avatarBase =
  'https://images.unsplash.com/photo-'

export const currentProfile: Profile = {
  id: 'julie',
  name: 'Julie',
  age: 27,
  bio: 'Eventyrer, alltid nysgjerrig og klar for nye opplevelser',
  distance: '2 km unna',
  verified: true,
  photo:
    'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=1100&q=85',
  membership: 'Pluss',
  location: 'Oslo',
  interests: [
    { label: 'Friluftsliv', tone: 'green', icon: Trees },
    { label: 'Trening', tone: 'orange', icon: Dumbbell },
    { label: 'Foto', tone: 'violet', icon: Camera },
    { label: 'Musikk', tone: 'pink', icon: Music2 },
    { label: 'Reise', tone: 'blue', icon: Plane },
    { label: 'Gaming', tone: 'teal', icon: Gamepad2 },
  ],
}

export const discoveryProfiles: Profile[] = [
  currentProfile,
  {
    id: 'amina-discovery',
    name: 'Amina',
    age: 29,
    bio: 'Kreativ matnerd som alltid finner nye steder før alle andre',
    distance: '4 km unna',
    verified: true,
    photo:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1100&q=85',
    membership: 'Premium',
    location: 'Grünerløkka',
    interests: [
      { label: 'Mat', tone: 'orange' },
      { label: 'Foto', tone: 'violet', icon: Camera },
      { label: 'Musikk', tone: 'pink', icon: Music2 },
      { label: 'Kreativt', tone: 'teal' },
    ],
  },
  {
    id: 'mathias-discovery',
    name: 'Mathias',
    age: 31,
    bio: 'Tar heller en kveld på stien enn en kveld i sofaen',
    distance: '7 km unna',
    verified: false,
    photo:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1100&q=85',
    membership: 'Gratis',
    location: 'Nydalen',
    interests: [
      { label: 'Friluftsliv', tone: 'green', icon: Trees },
      { label: 'Trening', tone: 'orange', icon: Dumbbell },
      { label: 'Reise', tone: 'blue', icon: Plane },
      { label: 'Foto', tone: 'violet', icon: Camera },
    ],
  },
  {
    id: 'erik-discovery',
    name: 'Erik',
    age: 26,
    bio: 'Bygger små AI-prosjekter og sier ja til spontane helgeturer',
    distance: '11 km unna',
    verified: true,
    photo:
      'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=1100&q=85',
    membership: 'Pluss',
    location: 'Majorstuen',
    interests: [
      { label: 'Tech', tone: 'blue' },
      { label: 'Gaming', tone: 'teal', icon: Gamepad2 },
      { label: 'Trening', tone: 'orange', icon: Dumbbell },
      { label: 'Reise', tone: 'blue', icon: Plane },
    ],
  },
]

export const memberAvatars = [
  `${avatarBase}1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80`,
  `${avatarBase}1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80`,
  `${avatarBase}1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80`,
  `${avatarBase}1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80`,
]

export const groups: Group[] = [
  {
    id: 'fjellturer',
    name: 'Fjellturer',
    category: 'Natur',
    members: '12,4K medlemmer',
    memberCount: 12400,
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85',
    avatars: memberAvatars,
    status: 'Aktiv',
    createdAt: '12.02.2026',
  },
  {
    id: 'lopegruppe',
    name: 'Løpegruppe',
    category: 'Sport',
    members: '8,7K medlemmer',
    memberCount: 8700,
    image:
      'https://images.unsplash.com/photo-1502904550040-7534597429ae?auto=format&fit=crop&w=900&q=85',
    avatars: memberAvatars.slice().reverse(),
    status: 'Aktiv',
    createdAt: '18.01.2026',
  },
  {
    id: 'kreative-skapere',
    name: 'Kreative skapere',
    category: 'Kreativt',
    members: '6,1K medlemmer',
    memberCount: 6100,
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85',
    avatars: memberAvatars,
    status: 'Aktiv',
    createdAt: '03.03.2026',
  },
  {
    id: 'mat-og-vin',
    name: 'Mat og vin',
    category: 'Mat',
    members: '9,3K medlemmer',
    memberCount: 9300,
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=85',
    avatars: memberAvatars.slice(1),
    status: 'Aktiv',
    createdAt: '29.11.2025',
  },
  {
    id: 'tech-ai',
    name: 'Tech & AI',
    category: 'Tech',
    members: '7,2K medlemmer',
    memberCount: 7200,
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=85',
    avatars: memberAvatars,
    status: 'Aktiv',
    createdAt: '07.04.2026',
  },
  {
    id: 'helgeturer',
    name: 'Helgeturer',
    category: 'Natur',
    members: '5,8K medlemmer',
    memberCount: 5800,
    image:
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=85',
    avatars: memberAvatars.slice().reverse(),
    status: 'Skjult',
    createdAt: '16.05.2026',
  },
]

export const feedPosts: FeedPost[] = [
  {
    id: 'post-1',
    author: 'Martin H.',
    authorAvatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80',
    group: 'Fjellturer',
    time: '2 t',
    text: 'Magisk morgen på Gaustatoppen i dag! Noen som har lyst på en tur neste helg?',
    images: [
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=700&q=85',
      'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=700&q=85',
    ],
    likes: 124,
    comments: 18,
  },
  {
    id: 'post-2',
    author: 'Sara L.',
    authorAvatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80',
    group: 'Fjellturer',
    time: '1 t',
    text: 'Så nydelig! Jeg blir gjerne med på søndag hvis været holder.',
    images: [],
    likes: 5,
    comments: 2,
  },
]

export const matches: Match[] = [
  {
    id: 'mathias',
    name: 'Mathias',
    avatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=220&q=80',
    interests: ['Friluftsliv', 'Foto', 'Reise'],
    lastActive: 'Aktiv nå',
    conversationId: 'chat-2',
  },
  {
    id: 'amina',
    name: 'Amina',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=220&q=80',
    interests: ['Mat', 'Musikk', 'Kreativt'],
    lastActive: '12 min siden',
    conversationId: 'chat-1',
  },
  {
    id: 'erik',
    name: 'Erik',
    avatar:
      'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=220&q=80',
    interests: ['Tech', 'Gaming', 'Trening'],
    lastActive: '1 t siden',
    conversationId: 'chat-3',
  },
]

export const conversations: Conversation[] = [
  {
    id: 'chat-1',
    name: 'Amina',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=220&q=80',
    lastMessage: 'Jeg har sett et kult matmarked på lørdag.',
    time: '09:42',
    unread: 2,
    messages: [
      { id: 'm1', from: 'them', text: 'Hei! Så at vi begge liker mat og foto.' },
      { id: 'm2', from: 'me', text: 'Perfekt kombo. Har du et sted du liker?' },
      { id: 'm3', from: 'them', text: 'Jeg har sett et kult matmarked på lørdag.' },
    ],
  },
  {
    id: 'chat-2',
    name: 'Mathias',
    avatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=220&q=80',
    lastMessage: 'Klar for en rolig tur etter jobb?',
    time: 'I går',
    unread: 0,
    messages: [
      { id: 'm1', from: 'them', text: 'Klar for en rolig tur etter jobb?' },
      { id: 'm2', from: 'me', text: 'Ja, hvis vi tar solnedgangen på toppen.' },
    ],
  },
  {
    id: 'chat-3',
    name: 'Erik',
    avatar:
      'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=220&q=80',
    lastMessage: 'Jeg fant en Tech & AI-gruppe du burde se.',
    time: 'Mandag',
    unread: 1,
    messages: [
      { id: 'm1', from: 'them', text: 'Jeg fant en Tech & AI-gruppe du burde se.' },
      { id: 'm2', from: 'me', text: 'Send den! Jeg trenger litt ny inspirasjon.' },
    ],
  },
]

export const notifications: NotificationItem[] = [
  {
    id: 'n1',
    type: 'match',
    title: 'Ny match',
    body: 'Du og Mathias liker begge friluftsliv, foto og reise.',
    time: 'Nå',
    unread: true,
  },
  {
    id: 'n2',
    type: 'comment',
    title: 'Ny kommentar',
    body: 'Sara svarte på innlegget ditt i Fjellturer.',
    time: '16 min',
    unread: true,
  },
  {
    id: 'n3',
    type: 'like',
    title: 'Noen likte innlegget ditt',
    body: 'Martin og 14 andre likte bildet ditt.',
    time: '1 t',
    unread: false,
  },
  {
    id: 'n4',
    type: 'invite',
    title: 'Gruppeinvitasjon',
    body: 'Du ble invitert til Helgeturer.',
    time: '3 t',
    unread: false,
  },
  {
    id: 'n5',
    type: 'event',
    title: 'Arrangement',
    body: 'Fjellturer planlegger soloppgangstur søndag 07:30.',
    time: 'I går',
    unread: false,
  },
]

export const ads: Ad[] = [
  {
    id: 'ad-1',
    title: 'Nye fjellsko fra Nordlys',
    description: 'Testet for norsk vær. 20% lanseringsrabatt denne uken.',
    image:
      'https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=800&q=85',
    link: 'https://example.com',
    status: 'Aktiv',
    placement: 'Profilkort',
    startDate: '26.06.2026',
    endDate: '10.07.2026',
  },
  {
    id: 'ad-2',
    title: 'Sommerkurs i foto',
    description: 'Lær å fange mennesker, natur og gyllent kveldslys.',
    image:
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=85',
    link: 'https://example.com',
    status: 'Aktiv',
    placement: 'Utforsk',
    startDate: '20.06.2026',
    endDate: '20.08.2026',
  },
  {
    id: 'ad-3',
    title: 'Turmat levert hjem',
    description: 'Lette retter for korte kveldsturer og lange helger.',
    image:
      'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=800&q=85',
    link: 'https://example.com',
    status: 'Inaktiv',
    placement: 'Aktivitetsfeed',
    startDate: '01.07.2026',
    endDate: '30.07.2026',
  },
]

export const memberships: Record<
  MembershipTier,
  { price: string; perks: string[]; tone: string }
> = {
  Gratis: {
    price: '0 kr',
    tone: 'muted',
    perks: [
      'Viser annonser',
      'Maks 10 matcher per dag',
      'Kan bli med i grupper',
      'Begrenset synlighet',
    ],
  },
  Pluss: {
    price: '200 kr per år',
    tone: 'plus',
    perks: [
      'Ingen annonser',
      'Opptil 200 matcher per dag',
      'Bedre synlighet',
      'Flere filtervalg',
    ],
  },
  Premium: {
    price: '499 kr per år',
    tone: 'premium',
    perks: [
      'Ingen annonser',
      'Ubegrenset matching',
      'Best synlighet',
      'Avanserte filter',
      'Tidlig tilgang til nye funksjoner',
    ],
  },
}

export const adminUsers: AdminUser[] = [
  {
    id: 'u1',
    name: 'Julie Nilsen',
    email: 'julie@example.com',
    membership: 'Pluss',
    status: 'Aktiv',
    createdAt: '12.06.2026',
    reports: 0,
  },
  {
    id: 'u2',
    name: 'Martin Holm',
    email: 'martin@example.com',
    membership: 'Gratis',
    status: 'Aktiv',
    createdAt: '18.06.2026',
    reports: 1,
  },
  {
    id: 'u3',
    name: 'Sara Lund',
    email: 'sara@example.com',
    membership: 'Premium',
    status: 'Aktiv',
    createdAt: '22.06.2026',
    reports: 0,
  },
  {
    id: 'u4',
    name: 'Andreas Vik',
    email: 'andreas@example.com',
    membership: 'Gratis',
    status: 'Deaktivert',
    createdAt: '01.06.2026',
    reports: 4,
  },
]

export const reportedPosts: ReportedPost[] = [
  {
    id: 'r1',
    author: 'Andreas V.',
    group: 'Fjellturer',
    reason: 'Uønsket promotering',
    status: 'Ny',
  },
  {
    id: 'r2',
    author: 'Nina S.',
    group: 'Mat og vin',
    reason: 'Rapportert bilde',
    status: 'Skjult',
  },
]

export const adminStats = {
  users: 48218,
  newUsers7Days: 1384,
  groups: groups.length,
  matches: 91842,
  reports: 17,
  activeAds: ads.filter((ad) => ad.status === 'Aktiv').length,
  membershipDistribution: {
    Gratis: 68,
    Pluss: 22,
    Premium: 10,
  },
}

export const verifiedIcon = BadgeCheck
