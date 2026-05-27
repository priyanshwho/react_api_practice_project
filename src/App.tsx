
import { Toaster } from 'react-hot-toast'
import RandomUsersPage from './pages/RandomUsersPage'

const App = () => {
  return (
    <>
      <RandomUsersPage />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 2600,
          style: {
            background: 'var(--surface-strong)',
            color: 'var(--text)',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow)',
          },
        }}
      />
    </>
  )
}

export default App
