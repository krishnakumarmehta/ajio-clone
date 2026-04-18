import { useState } from 'react'
import { Search, Heart, ShoppingBag, ChevronDown, Menu, X } from 'lucide-react'

const AjioHeader = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    { label: 'MEN', hasDropdown: true },
    { label: 'WOMEN', hasDropdown: true },
    { label: 'KIDS', hasDropdown: true },
    { label: 'BEAUTY', hasDropdown: true },
    { label: 'HOME & KITCHEN', hasDropdown: true },
  ]

  return (
    <header className="ajio-header">
      <div className="header-shell">
        <div className="header-topbar">
          <span>KRISHNA KUMAR</span>
          <a href="#">My Account</a>
          <a href="#">Sign Out</a>
          <a href="#">Customer Care</a>
          <a href="#" className="luxe-link">
            Visit AJIOLUXE
          </a>
        </div>

        <div className="header-main">
          <div className="brand-lockup">
            <img
              className="brand-logo"
              src="https://assets-jiocdn.ajio.com/static/img/Ajio-Logo.svg"
              alt="AJIO"
            />
          </div>

          <nav className={`header-nav ${menuOpen ? 'is-open' : ''}`}>
            {navItems.map((item) => (
              <button key={item.label} type="button">
                {item.label}
                {item.hasDropdown && <ChevronDown size={16} />}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <div className="search-wrap">
              <input
                type="text"
                placeholder="Search AJIO"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search AJIO"
              />
              <button type="button" className="search-btn" aria-label="Search">
                <Search size={20} />
              </button>
            </div>

            <button type="button" className="icon-btn" aria-label="Wishlist">
              <Heart size={22} />
            </button>

            <button type="button" className="icon-btn" aria-label="Cart">
              <ShoppingBag size={22} />
            </button>

            <button
              type="button"
              className="menu-toggle"
              aria-label="Toggle navigation"
              onClick={() => setMenuOpen((current) => !current)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default AjioHeader