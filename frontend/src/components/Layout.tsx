import type { ReactNode } from 'react'
import { Footer } from './Footer'
import { LoginModal } from './LoginModal'
import { Navbar } from './Navbar'

interface Props {
  children: ReactNode
  currentPath: string
  authOn: boolean
  isLoggedIn: boolean
  isLoginModalOpen: boolean
  loginNotice?: string | null
  onOpenLogin: () => void
  onCloseLogin: () => void
  onLoginSuccess: () => void
  onLogout: () => void
}

export function Layout({
  children,
  currentPath,
  authOn,
  isLoggedIn,
  isLoginModalOpen,
  loginNotice,
  onOpenLogin,
  onCloseLogin,
  onLoginSuccess,
  onLogout,
}: Props) {
  const isHome = currentPath === '' || currentPath === '#/' || currentPath === '/'

  return (
    <div className="min-h-screen flex flex-col bg-background-50 text-foreground-950 antialiased">
      <Navbar
        currentPath={currentPath}
        authOn={authOn}
        isLoggedIn={isLoggedIn}
        onOpenLogin={onOpenLogin}
        onLogout={onLogout}
      />

      <main className={`flex-1 w-full ${isHome ? '' : 'pt-16 md:pt-20'}`}>
        {children}
      </main>

      <Footer />

      <LoginModal
        isOpen={isLoginModalOpen}
        notice={loginNotice}
        onClose={onCloseLogin}
        onSuccess={onLoginSuccess}
      />
    </div>
  )
}
