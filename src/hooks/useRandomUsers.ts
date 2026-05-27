import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchRandomUsers, type UserProfile } from '../utils/randomUsers'

const DEFAULT_PAGE_SIZE = 12

export function useRandomUsers(pageSize = DEFAULT_PAGE_SIZE) {
  const [users, setUsers] = useState<UserProfile[]>([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalItems, setTotalItems] = useState(0)
  const [isInitialLoading, setIsInitialLoading] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [reloadSeed, setReloadSeed] = useState(0)
  const abortRef = useRef<AbortController | null>(null)

  const loadPage = useCallback(
    async (pageToLoad: number) => {
      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller

      if (pageToLoad === 1) {
        setIsInitialLoading(true)
        setError(null)
        setUsers([])
      } else {
        setIsLoadingMore(true)
      }

      try {
        const result = await fetchRandomUsers(pageToLoad, pageSize, controller.signal)

        setUsers((currentUsers) =>
          pageToLoad === 1 ? result.users : [...currentUsers, ...result.users],
        )
        setPage(result.page)
        setTotalPages(result.totalPages)
        setTotalItems(result.totalItems)
      } catch (fetchError) {
        if (controller.signal.aborted) {
          return
        }

        const message = fetchError instanceof Error ? fetchError.message : 'Failed to load users'
        setError(message)
      } finally {
        if (!controller.signal.aborted) {
          setIsInitialLoading(false)
          setIsLoadingMore(false)
        }
      }
    },
    [pageSize],
  )

  useEffect(() => {
    void loadPage(1)

    return () => {
      abortRef.current?.abort()
    }
  }, [loadPage, reloadSeed])

  const loadMore = useCallback(() => {
    if (isInitialLoading || isLoadingMore || error || page >= totalPages) {
      return
    }

    void loadPage(page + 1)
  }, [error, isInitialLoading, isLoadingMore, loadPage, page, totalPages])

  const refresh = useCallback(() => {
    setError(null)
    setReloadSeed((currentSeed) => currentSeed + 1)
  }, [])

  return {
    users,
    error,
    isInitialLoading,
    isLoadingMore,
    loadMore,
    refresh,
    page,
    totalPages,
    totalItems,
    hasMore: page < totalPages,
  }
}