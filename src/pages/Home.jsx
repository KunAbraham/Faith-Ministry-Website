import Hero from '../components/Hero'
import { events } from '../data/events'
import { sermonList } from '../data/sermons'
import { Link } from 'react-router-dom'

export default function Home() {
  const latest = sermonList[0]
  return (
    <div>
      <Hero />
      <section className="section">
        <div className="container grid grid-2">
          <div className="panel">
            <div className="h2">You’re welcome here.</div>
            <p className="lead">At Faith Intercessory Prayer Ministries International, we’re a diverse community united by prayer, worship, and service. Whether you’re exploring faith for the first time or looking for a church home, you’ll find a warm welcome and opportunities to grow.</p>
          </div>
          <div className="panel">
            <div className="h2">What We Believe</div>
            <ul>
              <li>Biblical-centered teaching and heartfelt worship</li>
              <li>Prayer that intercedes, heals, and transforms</li>
              <li>Active outreach and community care</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="h2">Upcoming Events</div>
          <div className="grid grid-3">
            {events.map(e => (
              <div key={e.title} className="panel">
                <div className="card-title">{e.title}</div>
                <div className="muted">{e.date}</div>
                <p>{e.description}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12 }}>
            <Link className="btn btn-outline" to="/news">See Full Calendar</Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container grid">
          <div className="panel">
            <div className="h2">Latest Sermon</div>
            <div className="card-title">{latest.title} — {latest.date}</div>
            <p className="muted">Pastor Ade leads a practical message about trusting God in uncertain times.</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <a className="btn btn-primary" href={latest.videoUrl} target="_blank">Watch Sermon</a>
              <Link className="btn btn-outline" to="/sermons">See More Sermons</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container grid grid-3">
          <div className="panel">
            <div className="h3">Join a Ministry</div>
            <p>Youth, Worship, Outreach, Intercessory Team.</p>
            <Link className="btn btn-outline" to="/contact">Join</Link>
          </div>
          <div className="panel">
            <div className="h3">Prayer Requests</div>
            <p>Submit a confidential request; our team prays daily.</p>
            <Link className="btn btn-outline" to="/contact">Submit</Link>
          </div>
          <div className="panel">
            <div className="h3">Serve the Community</div>
            <p>Volunteer opportunities and event sign-ups.</p>
            <Link className="btn btn-outline" to="/contact">Sign Up</Link>
          </div>
        </div>
      </section>
      <section className="section" id="donate">
        <div className="container panel" style={{ borderColor: 'var(--gold)' }}>
          <div className="h2">Your generosity changes lives.</div>
          <p>Support our ministries and community work.</p>
          <Link className="btn btn-accent" to="/donation">Donate Now</Link>
        </div>
      </section>
    </div>
  )
}
