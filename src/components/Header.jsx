import { useState } from 'react'
import TopBar from './TopBar'
import NavBar from './NavBar'

function Header() {
  const [showTopBar, setShowTopBar] = useState(true)

  return (
    <header className="sticky top-0 z-50 bg-white">
      {showTopBar && <TopBar onClose={() => setShowTopBar(false)} />}
      <NavBar />
    </header>
  )
}

export default Header

