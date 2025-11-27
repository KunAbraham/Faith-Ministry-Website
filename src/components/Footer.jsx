import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-cols">
          <div>
            <div className="brand">
              <div className="brand-mark" />
              <span>Faith Intercessory Prayer Ministries International</span>
            </div>
            <p className="muted">A place to meet God, find community, and grow in faith.</p>
            <div className="socials">
              <a href="#" className="social" aria-label="Facebook">f</a>
              <a href="#" className="social" aria-label="Instagram">i</a>
              <a href="#" className="social" aria-label="YouTube">y</a>
            </div>
          </div>
          <div>
            <div className="h3">Quick Links</div>
            <div style={{ display: 'grid', gap: 8 }}>
              <Link to="/">Home</Link>
              <Link to="/sermons">Sermons</Link>
              <Link to="/news">News</Link>
              <Link to="/donation">Donation</Link>
              <Link to="/about">About Us</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
          <div>
            <div className="h3">Newsletter</div>
            <p className="muted">Stay connected. Get weekly updates and sermon highlights.</p>
            <form className="newsletter" onSubmit={(e) => e.preventDefault()}>
              <input className="input" type="email" required placeholder="Enter email" />
              <button className="btn btn-primary" type="submit">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="muted" style={{ marginTop: 18 }}>
          © {new Date().getFullYear()} Faith Intercessory Prayer Ministries International Inc
        </div>
      </div>
    </footer>
  )
}
