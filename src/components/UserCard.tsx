import { motion } from 'framer-motion'
import { Bookmark, Mail, MapPin, Phone, VenusAndMars, UserCircle2 } from 'lucide-react'
import type { UserProfile } from '../utils/randomUsers'
import { clampText } from '../utils/formatters'

type UserCardProps = {
  user: UserProfile
  isFavorite: boolean
  onSelect: (user: UserProfile) => void
  onToggleFavorite: (userId: string) => void
}

function UserCard({ user, isFavorite, onSelect, onToggleFavorite }: UserCardProps) {
  return (
    <motion.article
      layout
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className="group glass-panel overflow-hidden rounded-3xl p-4 shadow-lg transition-transform"
    >
      <button
        type="button"
        onClick={() => onSelect(user)}
        className="flex w-full flex-col gap-4 text-left outline-none"
      >
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <img
              src={user.picture}
              alt={user.fullName}
              className="h-20 w-20 rounded-2xl object-cover ring-1 ring-white/30 transition duration-300 group-hover:scale-[1.02]"
            />
            <div className="absolute -bottom-1 -right-1 rounded-full border border-white/20 bg-[color:var(--surface-strong)] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-[color:var(--muted)]">
              {user.age}y
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[color:var(--muted)]">
                  {user.gender}
                </p>
                <h3 className="mt-1 truncate text-lg font-extrabold tracking-tight text-[color:var(--text)]">
                  {user.fullName}
                </h3>
              </div>

              <span className="inline-flex items-center rounded-full border border-[color:var(--border)] bg-white/10 px-3 py-1 text-xs font-semibold capitalize text-[color:var(--text)]">
                {user.country}
              </span>
            </div>

            <p className="mt-3 flex items-center gap-2 text-sm text-[color:var(--muted)]">
              <Mail className="h-4 w-4 shrink-0" />
              <span className="truncate">{clampText(user.email, 28)}</span>
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm text-[color:var(--muted)]">
              <Phone className="h-4 w-4 shrink-0" />
              <span>{user.phone}</span>
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm text-[color:var(--muted)]">
              <MapPin className="h-4 w-4 shrink-0" />
              <span className="truncate">{user.city}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[color:var(--border)] pt-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
            <VenusAndMars className="h-4 w-4" />
            {user.gender}
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
            <UserCircle2 className="h-4 w-4" />
            {user.username}
          </div>
        </div>
      </button>

      <motion.button
        type="button"
        onClick={() => onToggleFavorite(user.id)}
        whileTap={{ scale: 0.95 }}
        className="mt-4 inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-white/10 px-3 py-2 text-sm font-semibold text-[color:var(--text)] transition hover:bg-white/20"
      >
        <Bookmark className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
        {isFavorite ? 'Bookmarked' : 'Bookmark'}
      </motion.button>
    </motion.article>
  )
}

export default UserCard