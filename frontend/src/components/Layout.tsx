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
  return (
    <div className="flex min-h-screen flex-col bg-[#faf7f0] text-[#1d2420] antialiased">
      <Navbar
        currentPath={currentPath}
        authOn={authOn}
        isLoggedIn={isLoggedIn}
        onOpenLogin={onOpenLogin}
        onLogout={onLogout}
      />

      <main className="flex-1 w-full">{children}</main>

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
