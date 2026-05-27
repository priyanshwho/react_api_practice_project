import { motion } from 'framer-motion'
import { ChevronRight, CloudAlert, MoonStar, SunMedium, Users, Package } from 'lucide-react'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import UserCard from '../components/UserCard'
import UserModal from '../components/UserModal'
import UserSkeleton from '../components/UserSkeleton'
import { useRandomUsers } from '../hooks/useRandomUsers'
import type { UserProfile } from '../utils/randomUsers'
import { useThemeMode } from '../utils/theme'
const FAVORITES_STORAGE_KEY = 'random-users-ui-favorites'

function readStoredFavorites() {
  if (typeof window === 'undefined') {
    return new Set<string>()
  }

  try {
    const stored = window.localStorage.getItem(FAVORITES_STORAGE_KEY)
    return new Set<string>(stored ? (JSON.parse(stored) as string[]) : [])
  } catch {
    return new Set<string>()
  }
}

function RandomUsersPage() {
  const { users, error, isInitialLoading, isLoadingMore, loadMore, refresh, hasMore, totalItems } = useRandomUsers(12)
  const { theme, toggleTheme, isDark } = useThemeMode()
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null)
  const [favorites, setFavorites] = useState<Set<string>>(() => readStoredFavorites())

  useEffect(() => {
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(Array.from(favorites)))
  }, [favorites])

  useEffect(() => {
    if (error) {
      toast.error(error)
    }
  }, [error])

  const favoriteCount = favorites.size

  const handleToggleFavorite = (userId: string) => {
    setFavorites((currentFavorites) => {
      const nextFavorites = new Set(currentFavorites)

      if (nextFavorites.has(userId)) {
        nextFavorites.delete(userId)
        toast('Removed from bookmarks', { id: `fav-${userId}` })
      } else {
        nextFavorites.add(userId)
        toast.success('Saved to bookmarks', { id: `fav-${userId}` })
      }

      return nextFavorites
    })
  }

  const handleThemeToggle = () => {
    toggleTheme()
    toast.success(theme === 'light' ? 'Dark mode enabled' : 'Light mode enabled')
  }

  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-4 sm:px-6 lg:px-8">
      <div className="ambient-orb ambient-orb-blue -left-24 top-10 h-80 w-80" />
      <div className="ambient-orb ambient-orb-violet right-0 top-32 h-96 w-96" />
      <div className="ambient-orb ambient-orb-cyan -bottom-24 left-1/2 h-80 w-80 -translate-x-1/2" />

      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="glass-panel sticky top-4 z-40 rounded-[1.75rem] px-4 py-4 sm:px-6"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--primary),var(--primary-strong))] text-white shadow-lg shadow-orange-500/20">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[color:var(--muted)]">
                  Random Users UI
                </p>
                <h1 className="text-2xl font-black tracking-tight text-[color:var(--text)] sm:text-3xl">
                  Modern user discovery dashboard
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <StatBadge label="Loaded" value={`${users.length}`} />
              <StatBadge label="Favorites" value={`${favoriteCount}`} />
              <StatBadge label="Total" value={`${totalItems}`} />
              <button
                type="button"
                onClick={handleThemeToggle}
                className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-white/10 px-4 py-2 text-sm font-semibold text-[color:var(--text)] transition hover:bg-white/20"
              >
                {isDark ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
                {isDark ? 'Light' : 'Dark'} mode
              </button>
            </div>
          </div>
        </motion.header>

        <section className="grid gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="glass-panel relative overflow-hidden rounded-[2rem] p-6 sm:p-8"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,168,37,0.18),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(194,106,54,0.16),transparent_22%)]" />
            <div className="absolute right-6 top-6 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(249,168,37,0.22),transparent_72%)] blur-2xl" />
            <div className="absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(194,106,54,0.18),transparent_72%)] blur-2xl" />

            <div className="flex flex-col gap-5">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[color:var(--border)] bg-white/10 px-4 py-2 text-sm font-semibold text-[color:var(--text)]">
                <Package className="h-4 w-4 text-[color:var(--primary)]" />
                Premium profile explorer
              </div>

              <div>
                <h2 className="max-w-2xl text-4xl font-black tracking-tight text-[color:var(--text)] sm:text-5xl lg:text-6xl">
                  Random users. Fast discovery.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-[color:var(--muted)] sm:text-lg">
                  Explore profiles in a clean and focused UI — search and filters removed for this build.
                </p>
              </div>
            </div>
          </motion.div>

            {/* Overview aside removed per request */}
        </section>

        {error ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel flex items-center justify-between gap-4 rounded-[1.75rem] p-5"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-400">
                <CloudAlert className="h-5 w-5" />
              </span>
              <div>
                <p className="font-bold text-[color:var(--text)]">Unable to load users</p>
                <p className="text-sm text-[color:var(--muted)]">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={refresh}
              className="rounded-full bg-[linear-gradient(135deg,var(--primary),var(--primary-strong))] px-4 py-2 text-sm font-bold text-white shadow-lg transition hover:scale-[1.02]"
            >
              Retry
            </button>
          </motion.div>
        ) : null}

        <section className="pb-10">
          {isInitialLoading ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 9 }).map((_, index) => (
                <UserSkeleton key={index} />
              ))}
            </div>
          ) : users.length > 0 ? (
            <>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-[color:var(--muted)]">
                  Showing <span className="text-[color:var(--text)]">{users.length}</span> loaded users
                </p>
                <p className="text-sm font-semibold text-[color:var(--muted)]">
                  {hasMore ? 'More profiles available' : 'You have reached the end of the feed'}
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {users.map((user) => (
                  <UserCard
                    key={user.id}
                    user={user}
                    isFavorite={favorites.has(user.id)}
                    onSelect={setSelectedUser}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>

              <div className="mt-8 flex flex-col items-center gap-4">
                <button
                  type="button"
                  onClick={loadMore}
                  disabled={!hasMore || isLoadingMore}
                  className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,var(--primary),var(--primary-strong))] px-6 py-3 text-sm font-bold text-white shadow-xl shadow-orange-500/20 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoadingMore ? 'Loading more users...' : hasMore ? 'Load more users' : 'No more users'}
                  <ChevronRight className="h-4 w-4" />
                </button>

                <p className="max-w-xl text-center text-sm leading-6 text-[color:var(--muted)]">
                  Load more appends the next API page without resetting the current search, filters, or bookmarks.
                </p>
              </div>
            </>
            ) : (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel rounded-[2rem] p-10 text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-[color:var(--text)]">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-black tracking-tight text-[color:var(--text)]">
                No users available
              </h3>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[color:var(--muted)]">There are currently no users to display. Try refreshing the feed.</p>
            </motion.div>
          )}
        </section>
      </div>

      <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
    </div>
  )
}

type StatBadgeProps = {
  label: string
  value: string
}

function StatBadge({ label, value }: StatBadgeProps) {
  return (
    <div className="rounded-full border border-[color:var(--border)] bg-white/10 px-4 py-2 text-sm font-semibold text-[color:var(--text)]">
      <span className="text-[color:var(--muted)]">{label}:</span> {value}
    </div>
  )
}

// MetricCard removed per user request

export default RandomUsersPage