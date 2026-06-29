import Players from './components/Players'

const styles = {
  wrapper: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0d0d0d 0%, #1a1a2e 100%)',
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
    </div>
  )
}

export default App
