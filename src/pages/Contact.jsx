import { useState } from 'react'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function submit(e) {
    e.preventDefault()
    if (!name || !email || !message) return
    setSubmitted(true)
  }

  return (
    <section className="section">
      <div className="container grid">
        <div className="panel">
          <div className="h2">Contact</div>
          <form onSubmit={submit} style={{ display: 'grid', gap: 12 }}>
            <input className="input" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
            <input className="input" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <textarea className="input" rows={5} placeholder="Message" value={message} onChange={e => setMessage(e.target.value)} />
            <button className="btn btn-primary">Send</button>
          </form>
          {submitted && <div style={{ marginTop: 12 }} className="panel">Thanks. We will be in touch.</div>}
        </div>
      </div>
    </section>
  )
}
