export function ProfilePhoto({ src = '/profile-photo.jpeg', alt = 'Bashar Ibrahem — AI & Machine Learning Engineer' }) {
  return (
    <div className="profile-photo-container">
      <div className="profile-photo-glow" aria-hidden="true" />
      <div className="profile-photo-frame">
        <img
          src={src}
          alt={alt}
          width="280"
          height="280"
          loading="eager"
          decoding="async"
          className="profile-photo-img"
        />
        <div className="profile-photo-glass-rim" aria-hidden="true" />
      </div>
      <div className="profile-photo-status-pill">
        <span className="profile-status-dot" aria-hidden="true" />
        <span className="profile-status-text">Available for Full-Time Roles</span>
      </div>
    </div>
  )
}
