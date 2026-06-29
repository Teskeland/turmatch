import { createContext, useContext } from 'react'
import type {
  Ad,
  AdminUser,
  AppState,
  AppUser,
  Group,
  MembershipTier,
  Profile,
  ReportedPost,
} from '../types'

export interface RegisterInput {
  name: string
  email: string
  password: string
  age: number
  location: string
  interests: string[]
  membership: MembershipTier
}

export interface CreateGroupInput {
  name: string
  category: string
  description: string
}

export interface CreatePostInput {
  groupId: string
  text: string
  images?: string[]
}

export interface AppStateValue {
  state: AppState
  currentUser: AppUser | null
  currentProfile: Profile | null
  discoveryProfiles: Profile[]
  adminUsers: AdminUser[]
  login: (email: string, password: string) => boolean
  logout: () => void
  registerUser: (input: RegisterInput) => AppUser
  updateCurrentUser: (updates: Partial<AppUser>) => void
  setCurrentMembership: (membership: MembershipTier) => void
  resetLocalData: () => void
  skipProfile: (profileId: string) => void
  likeProfile: (profile: Profile, superLike?: boolean) => void
  createGroup: (input: CreateGroupInput) => Group
  toggleJoinGroup: (groupId: string) => void
  togglePostLike: (postId: string) => void
  togglePostSaved: (postId: string) => void
  addPostComment: (postId: string, text: string) => void
  createPost: (input: CreatePostInput) => void
  reportPost: (postId: string, reason: string) => void
  sendMessage: (conversationId: string, text: string) => void
  markConversationRead: (conversationId: string) => void
  markNotificationRead: (notificationId: string) => void
  updateAdminUser: (userId: string, updates: Partial<AdminUser>) => void
  deleteAdminUser: (userId: string) => void
  updateGroup: (groupId: string, updates: Partial<Group>) => void
  deleteGroup: (groupId: string) => void
  updateReportedPost: (postId: string, updates: Partial<ReportedPost>) => void
  deleteReportedPost: (postId: string) => void
  createAd: (ad: Omit<Ad, 'id'>) => void
  toggleAdStatus: (adId: string) => void
}

export const AppStateContext = createContext<AppStateValue | null>(null)

export function useAppState() {
  const context = useContext(AppStateContext)
  if (!context) throw new Error('useAppState must be used within AppStateProvider')
  return context
}
