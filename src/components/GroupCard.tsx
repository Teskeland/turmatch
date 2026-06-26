import { UsersRound } from 'lucide-react'
import type { Group } from '../types'
import { AvatarStack } from './AvatarStack'

interface GroupCardProps {
  group: Group
  onOpen: (groupId: string) => void
}

export function GroupCard({ group, onOpen }: GroupCardProps) {
  return (
    <button className="group-card" type="button" onClick={() => onOpen(group.id)}>
      <img src={group.image} alt="" />
      <span className="group-card__shade" />
      <div className="group-card__content">
        <h3>{group.name}</h3>
        <div className="group-card__meta">
          <AvatarStack avatars={group.avatars} />
          <span>
            <UsersRound size={13} />
            {group.members}
          </span>
        </div>
      </div>
    </button>
  )
}
