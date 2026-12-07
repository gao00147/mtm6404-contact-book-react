function Avatar({ firstName, lastName, size }) {
  const initials = (firstName ? firstName[0] : '') + (lastName ? lastName[0] : '')

  return (
    <span className={size === 'large' ? 'avatar avatar-large' : 'avatar'}>
      {initials.toUpperCase()}
    </span>
  )
}

export default Avatar
