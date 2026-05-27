import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, CheckCircle2, Globe2, MapPin, Phone, X } from 'lucide-react'
import { useEffect } from 'react'
import type { ComponentType } from 'react'
import type { UserProfile } from '../utils/randomUsers'
import { formatDateTime } from '../utils/formatters'

type UserModalProps = {
  user: UserProfile | null
  onClose: () => void
}

function UserModal({ user, onClose }: UserModalProps) {
  useEffect(() => {
    if (!user) {
      return
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose, user])

  return (
    <AnimatePresence>
      {user ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.button
            type="button"
            aria-label="Close user details"
            className="absolute inset-0 bg-[#24160f]/55 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.section
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="glass-panel relative z-10 w-full max-w-4xl overflow-hidden rounded-[2rem]"
          >
            <div className="grid gap-0 lg:grid-cols-[340px_1fr]">
              <div className="relative bg-[linear-gradient(180deg,rgba(217,119,63,0.2),rgba(154,93,63,0.08))] p-6 lg:p-8">
                <button
                  type="button"
                  onClick={onClose}
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--border)] bg-[color:var(--surface-strong)] text-[color:var(--text)] transition hover:scale-105"
                >
                  <X className="h-4 w-4" />
                </button>

                <img
                  src={user.picture}
                  alt={user.fullName}
                  className="mx-auto h-48 w-48 rounded-[2rem] object-cover shadow-2xl ring-1 ring-white/20"
                />

                <div className="mt-6 text-center">
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[color:var(--muted)]">
                    {user.gender} · {user.nat}
                  </p>
                  <h2 className="mt-3 text-3xl font-black tracking-tight text-[color:var(--text)]">
                    {user.fullName}
                  </h2>
                  <p className="mt-2 text-[color:var(--muted)]">@{user.username}</p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-[color:var(--muted)]">
                  <div className="glass-panel-strong rounded-2xl p-4 text-center">
                    <p className="text-xs uppercase tracking-[0.25em]">Age</p>
                    <p className="mt-1 text-2xl font-black text-[color:var(--text)]">{user.age}</p>
                  </div>
                  <div className="glass-panel-strong rounded-2xl p-4 text-center">
                    <p className="text-xs uppercase tracking-[0.25em]">Country</p>
                    <p className="mt-1 text-lg font-extrabold text-[color:var(--text)]">{user.country}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6 p-6 lg:p-8">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[color:var(--muted)]">
                    Full profile
                  </p>
                  <h3 className="mt-2 text-2xl font-black tracking-tight text-[color:var(--text)]">
                    Account and contact details
                  </h3>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <DetailItem label="Email" value={user.email} icon={CheckCircle2} />
                  <DetailItem label="Phone" value={user.phone} icon={Phone} />
                  <DetailItem label="Cell" value={user.cell} icon={Phone} />
                  <DetailItem label="Location" value={`${user.city}, ${user.state}`} icon={MapPin} />
                  <DetailItem label="Street" value={user.street} icon={MapPin} />
                  <DetailItem label="Timezone" value={user.timezone} icon={Globe2} />
                  <DetailItem label="Registered" value={formatDateTime(user.registeredAt)} icon={CalendarDays} />
                  <DetailItem label="DOB" value={formatDateTime(user.dateOfBirth)} icon={CalendarDays} />
                </div>

                <div className="rounded-[1.5rem] border border-[color:var(--border)] bg-white/8 p-5 text-sm text-[color:var(--muted)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--muted)]">
                    Coordinates
                  </p>
                  <p className="mt-2 font-semibold text-[color:var(--text)]">
                    Latitude {user.coordinates.latitude} · Longitude {user.coordinates.longitude}
                  </p>
                  <p className="mt-2 leading-6">
                    The modal keeps the card details compact while exposing the full profile context for quick review.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

type DetailItemProps = {
  label: string
  value: string
  icon: ComponentType<{ className?: string }>
}

function DetailItem({ label, value, icon: Icon }: DetailItemProps) {
  return (
    <div className="rounded-[1.35rem] border border-[color:var(--border)] bg-white/8 p-4">
      <div className="flex items-center gap-3 text-[color:var(--muted)]">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
          <Icon className="h-4 w-4" />
        </span>
        <p className="text-xs font-semibold uppercase tracking-[0.25em]">{label}</p>
      </div>
      <p className="mt-3 break-words text-sm font-semibold text-[color:var(--text)]">{value}</p>
    </div>
  )
}

export default UserModal