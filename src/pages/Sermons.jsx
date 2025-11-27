import { useMemo, useState } from 'react'
import { sermonList } from '../data/sermons'

export default function Sermons() {
  const [q, setQ] = useState('')
  const [speaker, setSpeaker] = useState('')
  const [tag, setTag] = useState('')
  const [sort, setSort] = useState('Newest')

  const speakers = Array.from(new Set(sermonList.map(s => s.speaker)))
  const tags = Array.from(new Set(sermonList.flatMap(s => s.tags)))

  const filtered = useMemo(() => {
    let list = sermonList.filter(s => {
      const matchQ = q ? (s.title.toLowerCase().includes(q.toLowerCase()) || (s.scripture || '').toLowerCase().includes(q.toLowerCase())) : true
      const matchSpeaker = speaker ? s.speaker === speaker : true
      const matchTag = tag ? s.tags.includes(tag) : true
      return matchQ && matchSpeaker && matchTag
    })
    if (sort === 'Newest') list = [...list].sort((a, b) => new Date(b.date) - new Date(a.date))
    return list
  }, [q, speaker, tag, sort])

  const bySeries = useMemo(() => {
    const map = {}
    filtered.forEach(s => {
      if (!map[s.series]) map[s.series] = []
      map[s.series].push(s)
    })
    return map
  }, [filtered])

  return (
    <section className="section">
      <div className="container">
        <div className="h2">Sermons</div>
        <div className="list-filters">
          <input className="search" placeholder="Search by keyword or scripture" value={q} onChange={e => setQ(e.target.value)} />
          <select className="select" value={speaker} onChange={e => setSpeaker(e.target.value)}>
            <option value="">All Speakers</option>
            {speakers.map(sp => <option key={sp} value={sp}>{sp}</option>)}
          </select>
          <select className="select" value={tag} onChange={e => setTag(e.target.value)}>
            <option value="">All Tags</option>
            {tags.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <select className="select" value={sort} onChange={e => setSort(e.target.value)}>
            <option>Newest</option>
          </select>
        </div>
        {Object.entries(bySeries).map(([series, items]) => (
          <div key={series} className="panel" style={{ marginBottom: 16 }}>
            <div className="h3">{series}</div>
            <div className="grid grid-2">
              {items.map(s => (
                <div key={s.id} className="panel">
                  <div className="card-title">{s.title}</div>
                  <div className="muted">{s.speaker} — {s.date} — ({s.length})</div>
                  <p>{s.description} Scripture: {s.scripture}</p>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <a className="btn btn-primary" href={s.videoUrl} target="_blank">Watch</a>
                    <span className="tag">{s.tags.join(', ')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
