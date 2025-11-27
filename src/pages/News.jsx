import { posts } from '../data/news'

export default function News() {
  return (
    <section className="section">
      <div className="container">
        <div className="h2">News</div>
        <div className="grid grid-2">
          {posts.map(p => (
            <div key={p.title} className="panel">
              <div className="card-title">{p.title}</div>
              <div className="muted">{p.date} • {p.category}</div>
              <p>{p.excerpt}</p>
              <a className="btn btn-outline" href="#">Read More</a>
            </div>
          ))}
        </div>
        <div className="panel" style={{ marginTop: 16 }}>
          <div className="h3">Stay connected</div>
          <form className="newsletter" onSubmit={(e) => e.preventDefault()}>
            <input className="input" type="email" required placeholder="Enter email" />
            <button className="btn btn-primary" type="submit">Subscribe</button>
          </form>
        </div>
      </div>
    </section>
  )
}
