import type { LucideIcon } from 'lucide-react'

export type MembershipTier = 'Gratis' | 'Pluss' | 'Premium'

export type AppRoute =
  | '/for-deg'
  | '/explore'
  | '/matches'
  | '/messages'
  | '/notifications'
  | '/profile'

export interface Interest {
  label: string
  tone: 'green' | 'orange' | 'violet' | 'pink' | 'blue' | 'teal'
  icon?: LucideIcon
}

export interface Profile {
  id: string
  name: string
  age: number
  bio: string
  distance: string
  verified: boolean
  photo: string
  interests: Interest[]
  membership: MembershipTier
  location: string
}

export interface Group {
  id: string
  name: string
  category: string
  members: string
  memberCount: number
  image: string
  avatars: string[]
  status: 'Aktiv' | 'Skjult'
  createdAt: string
}

export interface FeedPost {
  id: string
  author: string
  authorAvatar: string
  group: string
  time: string
  text: string
  images: string[]
  likes: number
  comments: number
}

export interface Match {
  id: string
  name: string
  avatar: string
  interests: string[]
  lastActive: string
  conversationId: string
}

export interface Conversation {
  id: string
  name: string
  avatar: string
  lastMessage: string
  time: string
  unread: number
  messages: Array<{
    id: string
    from: 'me' | 'them'
    text: string
  }>
}

export interface NotificationItem {
  id: string
  type: 'match' | 'comment' | 'like' | 'invite' | 'event'
  title: string
  body: string
  time: string
  unread: boolean
}

export interface Ad {
  id: string
  title: string
  description: string
  image: string
  link: string
  status: 'Aktiv' | 'Inaktiv'
  placement: 'Profilkort' | 'Aktivitetsfeed' | 'Utforsk'
  startDate: string
  endDate: string
}

export interface AdminUser {
  id: string
  name: string
  email: string
  membership: MembershipTier
  status: 'Aktiv' | 'Deaktivert'
  createdAt: string
  reports: number
}

export interface ReportedPost {
  id: string
  author: string
  group: string
  reason: string
  status: 'Ny' | 'Godkjent' | 'Skjult'
}

export interface AppUser {
  id: string
  name: string
  email: string
  password: string
  age: number
  bio: string
  location: string
  photo: string
  membership: MembershipTier
  interests: string[]
  status: 'Aktiv' | 'Deaktivert'
  createdAt: string
  reports: number
  verified: boolean
  isAdmin: boolean
}

export interface AppState {
  users: AppUser[]
  currentUserId: string | null
  groups: Group[]
  posts: FeedPost[]
  matches: Match[]
  conversations: Conversation[]
  notifications: NotificationItem[]
  ads: Ad[]
  reportedPosts: ReportedPost[]
  joinedGroupIds: string[]
  likedPostIds: string[]
  savedPostIds: string[]
  readNotificationIds: string[]
  skippedProfileIds: string[]
  likedProfileIds: string[]
}
