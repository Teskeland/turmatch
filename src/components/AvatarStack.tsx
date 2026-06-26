interface AvatarStackProps {
  avatars: string[]
  size?: 'sm' | 'md'
}

export function AvatarStack({ avatars, size = 'sm' }: AvatarStackProps) {
  return (
    <div className={`avatar-stack avatar-stack--${size}`} aria-label="Medlemmer">
      {avatars.slice(0, 4).map((avatar) => (
        <img src={avatar} alt="" key={avatar} />
      ))}
    </div>
  )
}
