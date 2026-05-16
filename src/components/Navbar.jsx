import { useState } from 'react'

function Navbar({ currentPage, setCurrentPage }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { name: 'Dashboard', page: 'dashboard' },
    { name: 'Invoices', page: 'invoices' },
    { name: 'New Invoice', page: 'new-invoice' },
  ]

  function handleNav(page) {
    setCurrentPage(page)
    setMenuOpen(false)
  }

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-blue-600 text-2xl">💳</span>
          <span className="font-bold text-gray-800 text-lg">PayTrack</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-2">
          {links.map(link => (
            <button
              key={link.page}
              onClick={() => handleNav(link.page)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors
                ${currentPage === link.page
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
                }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
        >
          <span className={`block w-6 h-0.5 bg-gray-600 transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-gray-600 transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-gray-600 transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 px-4 py-3 flex flex-col gap-2">
          {links.map(link => (
            <button
              key={link.page}
              onClick={() => handleNav(link.page)}
              className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors
                ${currentPage === link.page
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
                }`}
            >
              {link.name}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navbar