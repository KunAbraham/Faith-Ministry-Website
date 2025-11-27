import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          <div className="brand-mark" />
          <span>Faith Intercessory</span>
        </Link>
        <div className="nav-links">
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/sermons" className="nav-link">Sermons</NavLink>
          <NavLink to="/news" className="nav-link">News</NavLink>
          <NavLink to="/donation" className="nav-link">Donation</NavLink>
          <NavLink to="/about" className="nav-link">About Us</NavLink>
          <NavLink to="/contact" className="nav-link">Contact</NavLink>
        </div>
        <div className="nav-actions">
          <Link className="btn btn-accent" to="/donation">Donate</Link>
          <button className="menu-btn" onClick={() => setOpen(v => !v)}>Menu</button>
        </div>
      </div>
      <div className={open ? 'mobile-menu open' : 'mobile-menu'}>
        <div className="mobile-list container">
          <NavLink to="/" className="mobile-link" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/sermons" className="mobile-link" onClick={() => setOpen(false)}>Sermons</NavLink>
          <NavLink to="/news" className="mobile-link" onClick={() => setOpen(false)}>News</NavLink>
          <NavLink to="/donation" className="mobile-link" onClick={() => setOpen(false)}>Donation</NavLink>
          <NavLink to="/about" className="mobile-link" onClick={() => setOpen(false)}>About Us</NavLink>
          <NavLink to="/contact" className="mobile-link" onClick={() => setOpen(false)}>Contact</NavLink>
        </div>
      </div>
    </nav>
  )
}
