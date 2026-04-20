import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import Footer from '../components/layout/Footer.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import Sidebar from '../components/layout/Sidebar.jsx'
import Modal from '../components/ui/Modal.jsx'
import ToastViewport from '../components/ui/ToastViewport.jsx'
import { useSkillMint } from '../hooks/useSkillMint.js'

export default function AppLayout() {
  const { logout, profileMenuOpen, setProfileMenuOpen, setMobileSidebarOpen } = useSkillMint()
  const [logoutOpen, setLogoutOpen] = useState(false)

  return (
    <div className="min-h-screen">
      <Navbar
        onMenuClick={() => {
          setMobileSidebarOpen(true)
          setProfileMenuOpen(false)
        }}
      />
      <ToastViewport />
      <div className="mx-auto flex w-full max-w-[1600px] gap-0 px-0 lg:gap-4 lg:px-4">
        <Sidebar />
        <div className="flex min-h-[calc(100vh-84px)] min-w-0 flex-1 flex-col px-4 pb-4 pt-5 sm:px-6 lg:pl-0">
          <main className="flex-1">
            <Outlet context={{ requestLogout: () => setLogoutOpen(true) }} />
          </main>
          <Footer />
        </div>
      </div>
      {profileMenuOpen ? (
        <button type="button" className="fixed inset-0 z-20" onClick={() => setProfileMenuOpen(false)} aria-label="Close profile menu" />
      ) : null}
      <Modal
        open={logoutOpen}
        title="Leave your demo workspace?"
        description="This will reset the current session UI state and close the profile menu."
        confirmLabel="Logout"
        onClose={() => setLogoutOpen(false)}
        onConfirm={() => {
          logout()
          setLogoutOpen(false)
        }}
      />
    </div>
  )
}
