function HeaderPage() {
  return (
    <header style={{ background: '#bcf357', padding: '16px', textAlign: 'center' }}>
      <h1 style={{ color: '#111111', margin: 0 }}>Ciara Wilma C. Aring</h1>
      <nav style={{ marginTop: '10px' }}>
        {['home','about','skills','projects','hobbies','education','achievements','resume','contact','gallery'].map(page => (
          <a key={page} href={`/${page}`} style={{ color: '#0a0908', margin: '0 8px', textTransform: 'capitalize', textDecoration: 'none' }}>
            {page}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default HeaderPage