import {
  Camera,
  Dumbbell,
  Gamepad2,
  Music2,
  Plane,
  Trees,
} from 'lucide-react'
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  adminUsers,
  ads,
  conversations,
  currentProfile as seededProfile,
  discoveryProfiles as seededDiscoveryProfiles,
  feedPosts,
  groups,
  matches,
  memberAvatars,
  notifications,
  reportedPosts,
} from '../data/mockData'
import type {
  Ad,
  AdminUser,
  AppState,
  AppUser,
  Group,
  Interest,
  Match,
  MembershipTier,
  Profile,
  ReportedPost,
} from '../types'
import {
  AppStateContext,
  type AppStateValue,
  type CreateGroupInput,
  type CreatePostInput,
  type RegisterInput,
} from './useAppState'

const storageKey = 'turmatch-app-state-v1'

const interestCatalog: Record<string, Interest> = {
  Friluftsliv: { label: 'Friluftsliv', tone: 'green', icon: Trees },
  Trening: { label: 'Trening', tone: 'orange', icon: Dumbbell },
  Foto: { label: 'Foto', tone: 'violet', icon: Camera },
  Musikk: { label: 'Musikk', tone: 'pink', icon: Music2 },
  Reise: { label: 'Reise', tone: 'blue', icon: Plane },
  Gaming: { label: 'Gaming', tone: 'teal', icon: Gamepad2 },
  Mat: { label: 'Mat', tone: 'orange' },
  Tech: { label: 'Tech', tone: 'blue' },
  Kreativt: { label: 'Kreativt', tone: 'teal' },
}

function getInterest(label: string): Interest {
  return interestCatalog[label] ?? { label, tone: 'violet' }
}

function createId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

function today() {
  return new Intl.DateTimeFormat('nb-NO', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date())
}

function formatMembers(count: number) {
  if (count >= 1000) return `${(count / 1000).toFixed(1).replace('.', ',')}K medlemmer`
  return `${count} medlemmer`
}

function seedUsers(): AppUser[] {
  return adminUsers.map((user, index) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    password: 'turmatch2026',
    age: user.name.startsWith('Julie') ? 27 : 28 + index,
    bio:
      user.name.startsWith('Julie')
        ? seededProfile.bio
        : 'Utforsker nye folk, grupper og aktiviteter i Turmatch.',
    location: user.name.startsWith('Julie') ? seededProfile.location : 'Oslo',
    photo: user.name.startsWith('Julie') ? seededProfile.photo : memberAvatars[index % memberAvatars.length],
    membership: user.membership,
    interests: seededProfile.interests.map((interest) => interest.label).slice(0, 4),
    status: user.status,
    createdAt: user.createdAt,
    reports: user.reports,
    verified: user.name.startsWith('Julie'),
    isAdmin: index === 0,
  }))
}

const initialState: AppState = {
  users: seedUsers(),
  currentUserId: 'u1',
  groups,
  posts: feedPosts,
  matches,
  conversations,
  notifications,
  ads,
  reportedPosts,
  joinedGroupIds: ['fjellturer'],
  likedPostIds: [],
  savedPostIds: [],
  readNotificationIds: [],
  skippedProfileIds: [],
  likedProfileIds: [],
}

function loadInitialState(): AppState {
  try {
    const stored = window.localStorage.getItem(storageKey)
    if (!stored) return initialState

    const parsed = { ...initialState, ...JSON.parse(stored) } as AppState

    return {
      ...parsed,
      users: parsed.users.map((user) =>
        user.id === 'u1' && user.photo === memberAvatars[0]
          ? { ...user, photo: seededProfile.photo }
          : user,
      ),
    }
  } catch {
    return initialState
  }
}

function toProfile(user: AppUser): Profile {
  return {
    id: user.id,
    name: user.name,
    age: user.age,
    bio: user.bio,
    distance: '0 km unna',
    verified: user.verified,
    photo: user.photo,
    interests: user.interests.map(getInterest),
    membership: user.membership,
    location: user.location,
  }
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(loadInitialState)

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(state))
  }, [state])

  const currentUser = useMemo(
    () => state.users.find((user) => user.id === state.currentUserId) ?? null,
    [state.currentUserId, state.users],
  )

  const currentProfile = useMemo(
    () => (currentUser ? toProfile(currentUser) : null),
    [currentUser],
  )

  const discoveryProfiles = useMemo(
    () =>
      seededDiscoveryProfiles
        .filter((profile) => profile.id !== currentUser?.id)
        .filter((profile) => !state.skippedProfileIds.includes(profile.id))
        .filter((profile) => !state.likedProfileIds.includes(profile.id)),
    [currentUser?.id, state.likedProfileIds, state.skippedProfileIds],
  )

  const adminUsers = useMemo<AdminUser[]>(
    () =>
      state.users.map((user) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        membership: user.membership,
        status: user.status,
        createdAt: user.createdAt,
        reports: user.reports,
      })),
    [state.users],
  )

  const login = useCallback((email: string, password: string) => {
    const user = state.users.find(
      (item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password,
    )

    if (!user || user.status === 'Deaktivert') return false
    setState((current) => ({ ...current, currentUserId: user.id }))
    return true
  }, [state.users])

  const logout = useCallback(() => {
    setState((current) => ({ ...current, currentUserId: null }))
  }, [])

  const registerUser = useCallback((input: RegisterInput) => {
    const newUser: AppUser = {
      id: createId('user'),
      name: input.name,
      email: input.email,
      password: input.password,
      age: input.age,
      bio: 'Ny på Turmatch og klar for å finne folk med felles interesser.',
      location: input.location,
      photo:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=220&q=80',
      membership: input.membership,
      interests: input.interests,
      status: 'Aktiv',
      createdAt: today(),
      reports: 0,
      verified: false,
      isAdmin: false,
    }

    setState((current) => ({
      ...current,
      currentUserId: newUser.id,
      users: [newUser, ...current.users.filter((user) => user.email !== newUser.email)],
      notifications: [
        {
          id: createId('notification'),
          type: 'match',
          title: 'Velkommen til Turmatch',
          body: 'Profilen din er opprettet. Start med å like noen profiler eller bli med i en gruppe.',
          time: 'Nå',
          unread: true,
        },
        ...current.notifications,
      ],
    }))

    return newUser
  }, [])

  const updateCurrentUser = useCallback((updates: Partial<AppUser>) => {
    setState((current) => ({
      ...current,
      users: current.users.map((user) =>
        user.id === current.currentUserId ? { ...user, ...updates } : user,
      ),
    }))
  }, [])

  const setCurrentMembership = useCallback((membership: MembershipTier) => {
    updateCurrentUser({ membership })
  }, [updateCurrentUser])

  const resetLocalData = useCallback(() => {
    window.localStorage.removeItem(storageKey)
    setState(initialState)
  }, [])

  const skipProfile = useCallback((profileId: string) => {
    setState((current) => ({
      ...current,
      skippedProfileIds: [...new Set([...current.skippedProfileIds, profileId])],
    }))
  }, [])

  const likeProfile = useCallback((profile: Profile, superLike = false) => {
    const conversationId = `chat-${profile.id}`
    const match: Match = {
      id: `match-${profile.id}`,
      name: profile.name,
      avatar: profile.photo,
      interests: profile.interests.map((interest) => interest.label).slice(0, 3),
      lastActive: superLike ? 'Superlike sendt' : 'Aktiv nå',
      conversationId,
    }

    setState((current) => ({
      ...current,
      likedProfileIds: [...new Set([...current.likedProfileIds, profile.id])],
      matches: current.matches.some((item) => item.id === match.id)
        ? current.matches
        : [match, ...current.matches],
      conversations: current.conversations.some((conversation) => conversation.id === conversationId)
        ? current.conversations
        : [
            {
              id: conversationId,
              name: profile.name,
              avatar: profile.photo,
              lastMessage: superLike ? 'Du sendte en superlike.' : 'Dere har matchet. Start samtalen!',
              time: 'Nå',
              unread: 0,
              messages: [
                {
                  id: createId('message'),
                  from: 'them',
                  text: 'Hei! Ser ut som vi deler flere interesser.',
                },
              ],
            },
            ...current.conversations,
          ],
      notifications: [
        {
          id: createId('notification'),
          type: 'match',
          title: superLike ? 'Superlike sendt' : 'Ny match',
          body: `${profile.name} ligger nå i matcher og meldinger.`,
          time: 'Nå',
          unread: true,
        },
        ...current.notifications,
      ],
    }))
  }, [])

  const createGroup = useCallback((input: CreateGroupInput) => {
    const group: Group = {
      id: createId('group'),
      name: input.name,
      category: input.category,
      members: '1 medlem',
      memberCount: 1,
      image:
        'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=85',
      avatars: currentUser ? [currentUser.photo, ...memberAvatars.slice(0, 3)] : memberAvatars,
      status: 'Aktiv',
      createdAt: today(),
    }

    setState((current) => ({
      ...current,
      groups: [group, ...current.groups],
      joinedGroupIds: [...new Set([group.id, ...current.joinedGroupIds])],
    }))

    return group
  }, [currentUser])

  const toggleJoinGroup = useCallback((groupId: string) => {
    setState((current) => {
      const isJoined = current.joinedGroupIds.includes(groupId)

      return {
        ...current,
        joinedGroupIds: isJoined
          ? current.joinedGroupIds.filter((id) => id !== groupId)
          : [...current.joinedGroupIds, groupId],
        groups: current.groups.map((group) => {
          if (group.id !== groupId) return group
          const memberCount = Math.max(0, group.memberCount + (isJoined ? -1 : 1))
          return { ...group, memberCount, members: formatMembers(memberCount) }
        }),
      }
    })
  }, [])

  const togglePostLike = useCallback((postId: string) => {
    setState((current) => {
      const liked = current.likedPostIds.includes(postId)

      return {
        ...current,
        likedPostIds: liked
          ? current.likedPostIds.filter((id) => id !== postId)
          : [...current.likedPostIds, postId],
        posts: current.posts.map((post) =>
          post.id === postId ? { ...post, likes: Math.max(0, post.likes + (liked ? -1 : 1)) } : post,
        ),
      }
    })
  }, [])

  const togglePostSaved = useCallback((postId: string) => {
    setState((current) => ({
      ...current,
      savedPostIds: current.savedPostIds.includes(postId)
        ? current.savedPostIds.filter((id) => id !== postId)
        : [...current.savedPostIds, postId],
    }))
  }, [])

  const addPostComment = useCallback((postId: string, text: string) => {
    if (!text.trim()) return

    setState((current) => ({
      ...current,
      posts: current.posts.map((post) =>
        post.id === postId ? { ...post, comments: post.comments + 1 } : post,
      ),
      notifications: [
        {
          id: createId('notification'),
          type: 'comment',
          title: 'Kommentar sendt',
          body: text.trim(),
          time: 'Nå',
          unread: false,
        },
        ...current.notifications,
      ],
    }))
  }, [])

  const createPost = useCallback((input: CreatePostInput) => {
    const group = state.groups.find((item) => item.id === input.groupId)
    if (!group || !currentUser || !input.text.trim()) return

    setState((current) => ({
      ...current,
      posts: [
        {
          id: createId('post'),
          author: currentUser.name,
          authorAvatar: currentUser.photo,
          group: group.name,
          time: 'Nå',
          text: input.text.trim(),
          images: input.images ?? [],
          likes: 0,
          comments: 0,
        },
        ...current.posts,
      ],
      notifications: [
        {
          id: createId('notification'),
          type: 'comment',
          title: 'Innlegg publisert',
          body: `Innlegget ditt er publisert i ${group.name}.`,
          time: 'Nå',
          unread: false,
        },
        ...current.notifications,
      ],
    }))
  }, [currentUser, state.groups])

  const reportPost = useCallback((postId: string, reason: string) => {
    const post = state.posts.find((item) => item.id === postId)
    if (!post) return

    setState((current) => ({
      ...current,
      reportedPosts: current.reportedPosts.some((item) => item.id === `report-${postId}`)
        ? current.reportedPosts
        : [
            {
              id: `report-${postId}`,
              author: post.author,
              group: post.group,
              reason,
              status: 'Ny',
            },
            ...current.reportedPosts,
          ],
      notifications: [
        {
          id: createId('notification'),
          type: 'comment',
          title: 'Rapport sendt',
          body: `Takk. Rapporten er sendt til admin for vurdering.`,
          time: 'Nå',
          unread: false,
        },
        ...current.notifications,
      ],
    }))
  }, [state.posts])

  const sendMessage = useCallback((conversationId: string, text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return

    setState((current) => ({
      ...current,
      conversations: current.conversations.map((conversation) =>
        conversation.id === conversationId
          ? {
              ...conversation,
              lastMessage: trimmed,
              time: 'Nå',
              messages: [
                ...conversation.messages,
                { id: createId('message'), from: 'me', text: trimmed },
              ],
            }
          : conversation,
      ),
    }))
  }, [])

  const markConversationRead = useCallback((conversationId: string) => {
    setState((current) => ({
      ...current,
      conversations: current.conversations.map((conversation) =>
        conversation.id === conversationId ? { ...conversation, unread: 0 } : conversation,
      ),
    }))
  }, [])

  const markNotificationRead = useCallback((notificationId: string) => {
    setState((current) => ({
      ...current,
      readNotificationIds: [...new Set([...current.readNotificationIds, notificationId])],
      notifications: current.notifications.map((notification) =>
        notification.id === notificationId ? { ...notification, unread: false } : notification,
      ),
    }))
  }, [])

  const updateAdminUser = useCallback((userId: string, updates: Partial<AdminUser>) => {
    setState((current) => ({
      ...current,
      users: current.users.map((user) =>
        user.id === userId
          ? {
              ...user,
              name: updates.name ?? user.name,
              email: updates.email ?? user.email,
              membership: updates.membership ?? user.membership,
              status: updates.status ?? user.status,
              createdAt: updates.createdAt ?? user.createdAt,
              reports: updates.reports ?? user.reports,
            }
          : user,
      ),
    }))
  }, [])

  const deleteAdminUser = useCallback((userId: string) => {
    setState((current) => ({
      ...current,
      currentUserId: current.currentUserId === userId ? null : current.currentUserId,
      users: current.users.filter((user) => user.id !== userId),
    }))
  }, [])

  const updateGroup = useCallback((groupId: string, updates: Partial<Group>) => {
    setState((current) => ({
      ...current,
      groups: current.groups.map((group) => (group.id === groupId ? { ...group, ...updates } : group)),
    }))
  }, [])

  const deleteGroup = useCallback((groupId: string) => {
    setState((current) => ({
      ...current,
      groups: current.groups.filter((group) => group.id !== groupId),
      joinedGroupIds: current.joinedGroupIds.filter((id) => id !== groupId),
    }))
  }, [])

  const updateReportedPost = useCallback((postId: string, updates: Partial<ReportedPost>) => {
    setState((current) => ({
      ...current,
      reportedPosts: current.reportedPosts.map((post) =>
        post.id === postId ? { ...post, ...updates } : post,
      ),
    }))
  }, [])

  const deleteReportedPost = useCallback((postId: string) => {
    setState((current) => ({
      ...current,
      reportedPosts: current.reportedPosts.filter((post) => post.id !== postId),
    }))
  }, [])

  const createAd = useCallback((ad: Omit<Ad, 'id'>) => {
    setState((current) => ({ ...current, ads: [{ ...ad, id: createId('ad') }, ...current.ads] }))
  }, [])

  const toggleAdStatus = useCallback((adId: string) => {
    setState((current) => ({
      ...current,
      ads: current.ads.map((ad) =>
        ad.id === adId ? { ...ad, status: ad.status === 'Aktiv' ? 'Inaktiv' : 'Aktiv' } : ad,
      ),
    }))
  }, [])

  const value = useMemo<AppStateValue>(
    () => ({
      state,
      currentUser,
      currentProfile,
      discoveryProfiles,
      adminUsers,
      login,
      logout,
      registerUser,
      updateCurrentUser,
      setCurrentMembership,
      resetLocalData,
      skipProfile,
      likeProfile,
      createGroup,
      toggleJoinGroup,
      togglePostLike,
      togglePostSaved,
      addPostComment,
      createPost,
      reportPost,
      sendMessage,
      markConversationRead,
      markNotificationRead,
      updateAdminUser,
      deleteAdminUser,
      updateGroup,
      deleteGroup,
      updateReportedPost,
      deleteReportedPost,
      createAd,
      toggleAdStatus,
    }),
    [
      addPostComment,
      adminUsers,
      createAd,
      createGroup,
      createPost,
      currentProfile,
      currentUser,
      deleteAdminUser,
      deleteGroup,
      deleteReportedPost,
      discoveryProfiles,
      likeProfile,
      login,
      logout,
      markConversationRead,
      markNotificationRead,
      registerUser,
      reportPost,
      resetLocalData,
      sendMessage,
      setCurrentMembership,
      skipProfile,
      state,
      toggleAdStatus,
      toggleJoinGroup,
      togglePostLike,
      togglePostSaved,
      updateAdminUser,
      updateCurrentUser,
      updateGroup,
      updateReportedPost,
    ],
  )

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}
