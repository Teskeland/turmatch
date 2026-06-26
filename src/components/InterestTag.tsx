import type { Interest } from '../types'

interface InterestTagProps {
  interest: Interest
}

export function InterestTag({ interest }: InterestTagProps) {
  const Icon = interest.icon

  return (
    <span className={`interest-tag interest-tag--${interest.tone}`}>
      {Icon ? <Icon size={15} /> : null}
      {interest.label}
    </span>
  )
}
