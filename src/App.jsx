import Players from './components/Players'

const soccerPitch = encodeURIComponent(`
  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 1000'>
    <defs>
      <linearGradient id='grass' x1='0' y1='0' x2='0' y2='1'>
        <stop offset='0%' stop-color='#1f6b3a'/>
        <stop offset='100%' stop-color='#134a28'/>
      </linearGradient>
    </defs>
    <rect width='1000' height='1000' fill='url(#grass)'/>
    <g fill='#ffffff' opacity='0.04'>
      <rect x='0' y='0' width='1000' height='111'/>
      <rect x='0' y='222' width='1000' height='111'/>
      <rect x='0' y='444' width='1000' height='111'/>
      <rect x='0' y='666' width='1000' height='111'/>
      <rect x='0' y='888' width='1000' height='111'/>
    </g>
    <g stroke='#ffffff' stroke-opacity='0.3' stroke-width='5' fill='none'>
      <rect x='40' y='40' width='920' height='920'/>
      <line x1='40' y1='500' x2='960' y2='500'/>
      <circle cx='500' cy='500' r='110'/>
      <rect x='40' y='320' width='160' height='360'/>
      <rect x='800' y='320' width='160' height='360'/>
      <rect x='40' y='420' width='60' height='160'/>
      <rect x='900' y='420' width='60' height='160'/>
    </g>
    <circle cx='500' cy='500' r='6' fill='#ffffff' fill-opacity='0.3'/>
  </svg>
`)

const styles = {
  wrapper: {
    minHeight: '100vh',
    backgroundColor: '#0d0d0d',
    backgroundImage: `linear-gradient(180deg, rgba(10,12,10,0.88) 0%, rgba(10,12,10,0.93) 100%), url("data:image/svg+xml,${soccerPitch}")`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: 'fixed',
  },
  header: {
    background: 'linear-gradient(90deg, #16213e 0%, #0f3460 100%)',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
    padding: '0 2rem',
    display: 'flex',
    alignItems: 'center',
    height: 64,
    gap: 12,
  },
  logo: {
    fontSize: 28,
  },
  title: {
    fontSize: 22,
    fontWeight: 800,
    background: 'linear-gradient(90deg, #e2c55a, #f5a623)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '-0.5px',
  },
  subtitle: {
    marginLeft: 'auto',
    fontSize: 12,
    color: 'rgba(255,255,255,0.35)',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  main: {
    maxWidth: 760,
    margin: '0 auto',
    padding: '2.5rem 1.5rem',
  },
  footer: {
    textAlign: 'center',
    padding: '1.5rem',
    fontSize: 12,
    color: 'rgba(255,255,255,0.3)',
  },
}

function App() {
  return (
    <div style={styles.wrapper}>
      <header style={styles.header}>
        <span style={styles.logo}>⚽</span>
        <span style={styles.title}>FifaApp</span>
        <span style={styles.subtitle}>Player Manager</span>
      </header>
      <main style={styles.main}>
        <Players />
      </main>
      <footer style={styles.footer}>Built by Guy Peres</footer>
    </div>
  )
}

export default App
