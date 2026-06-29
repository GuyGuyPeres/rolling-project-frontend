import { useState, useEffect } from 'react'

const EMPTY_FORM = { name: '', team: '', position: '', rating: '' }

const POSITION_COLORS = {
  Forward:    { bg: 'rgba(239,68,68,0.15)',  border: 'rgba(239,68,68,0.4)',  text: '#f87171' },
  Midfielder: { bg: 'rgba(234,179,8,0.15)',  border: 'rgba(234,179,8,0.4)',  text: '#fbbf24' },
  Defender:   { bg: 'rgba(59,130,246,0.15)', border: 'rgba(59,130,246,0.4)', text: '#60a5fa' },
  Goalkeeper: { bg: 'rgba(168,85,247,0.15)', border: 'rgba(168,85,247,0.4)', text: '#c084fc' },
}

function getRatingColor(r) {
  if (r >= 85) return '#22c55e'
  if (r >= 75) return '#84cc16'
  if (r >= 65) return '#eab308'
  return '#f97316'
}

function PositionBadge({ position }) {
  const style = POSITION_COLORS[position] || { bg: 'rgba(255,255,255,0.08)', border: 'rgba(255,255,255,0.15)', text: '#aaa' }
  return (
    <span style={{
      fontSize: 11, fontWeight: 600, letterSpacing: 0.5,
      padding: '2px 8px', borderRadius: 4,
      background: style.bg, border: `1px solid ${style.border}`, color: style.text,
    }}>
      {position}
    </span>
  )
}

const s = {
  sectionTitle: {
    fontSize: 11, fontWeight: 600, letterSpacing: 1.5,
    textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)',
    marginBottom: 12,
  },
  formCard: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 14,
    padding: '20px 20px 18px',
    marginBottom: 32,
  },
  formRow: { display: 'flex', gap: 10, flexWrap: 'wrap' },
  input: {
    flex: '1 1 140px',
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: 8,
    color: '#f0f0f0',
    fontSize: 14,
    padding: '10px 14px',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  btn: {
    background: 'linear-gradient(135deg, #e2c55a, #f5a623)',
    border: 'none',
    borderRadius: 8,
    color: '#111',
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 700,
    padding: '10px 22px',
    whiteSpace: 'nowrap',
    transition: 'opacity 0.2s',
  },
  playerCard: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 12,
    padding: '14px 18px',
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    marginBottom: 10,
    transition: 'background 0.2s, border-color 0.2s',
  },
  ratingBadge: (r) => ({
    width: 44, height: 44, borderRadius: 10, flexShrink: 0,
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    background: `${getRatingColor(r)}18`,
    border: `2px solid ${getRatingColor(r)}55`,
    gap: 1,
  }),
  ratingNum: (r) => ({ fontSize: 15, fontWeight: 800, color: getRatingColor(r), lineHeight: 1 }),
  ratingLabel: { fontSize: 8, fontWeight: 600, color: 'rgba(255,255,255,0.3)', letterSpacing: 0.5 },
  playerInfo: { flex: 1, minWidth: 0 },
  playerName: { fontSize: 15, fontWeight: 700, color: '#f0f0f0', marginBottom: 4 },
  playerMeta: { display: 'flex', alignItems: 'center', gap: 8 },
  teamName: { fontSize: 12, color: 'rgba(255,255,255,0.45)' },
  deleteBtn: {
    background: 'rgba(239,68,68,0.1)',
    border: '1px solid rgba(239,68,68,0.25)',
    borderRadius: 7,
    color: '#f87171',
    cursor: 'pointer',
    fontSize: 12,
    fontWeight: 600,
    padding: '6px 12px',
    transition: 'background 0.2s',
    flexShrink: 0,
  },
  emptyState: {
    textAlign: 'center', padding: '48px 0',
    color: 'rgba(255,255,255,0.25)', fontSize: 14,
  },
}

function Players() {
  const [players, setPlayers] = useState([])
  const [form, setForm] = useState(EMPTY_FORM)
  const [loading, setLoading] = useState(true)

  const fetchPlayers = async () => {
    const res = await fetch('/api/players')
    setPlayers(await res.json())
    setLoading(false)
  }

  useEffect(() => { fetchPlayers() }, [])

  const addPlayer = async (e) => {
    e.preventDefault()
    await fetch('/api/players', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, rating: Number(form.rating) }),
    })
    setForm(EMPTY_FORM)
    fetchPlayers()
  }

  const deletePlayer = async (id) => {
    await fetch(`/api/players/${id}`, { method: 'DELETE' })
    fetchPlayers()
  }

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  return (
    <div>
      <div style={s.formCard}>
        <p style={s.sectionTitle}>Add Player</p>
        <form onSubmit={addPlayer} style={s.formRow}>
          <input style={s.input} placeholder="Player name" value={form.name} onChange={handleChange('name')} required />
          <input style={s.input} placeholder="Team" value={form.team} onChange={handleChange('team')} required />
          <input style={s.input} placeholder="Position" value={form.position} onChange={handleChange('position')} required />
          <input style={{ ...s.input, flex: '0 1 90px' }} placeholder="Rating" type="number" min="1" max="99" value={form.rating} onChange={handleChange('rating')} required />
          <button style={s.btn} type="submit">+ Add</button>
        </form>
      </div>

      <p style={s.sectionTitle}>
        {loading ? 'Loading…' : `${players.length} Player${players.length !== 1 ? 's' : ''}`}
      </p>

      {!loading && players.length === 0 ? (
        <div style={s.emptyState}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>⚽</div>
          No players yet — add one above!
        </div>
      ) : (
        players.map((player) => (
          <div key={player._id} style={s.playerCard}>
            <div style={s.ratingBadge(player.rating)}>
              <span style={s.ratingNum(player.rating)}>{player.rating}</span>
              <span style={s.ratingLabel}>OVR</span>
            </div>
            <div style={s.playerInfo}>
              <div style={s.playerName}>{player.name}</div>
              <div style={s.playerMeta}>
                <span style={s.teamName}>{player.team}</span>
                <PositionBadge position={player.position} />
              </div>
            </div>
            <button style={s.deleteBtn} onClick={() => deletePlayer(player._id)}>Remove</button>
          </div>
        ))
      )}
    </div>
  )
}

export default Players
