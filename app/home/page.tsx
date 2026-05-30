import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function HomePage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ padding: '40px', minHeight: '80vh' }}>
        <h1>Welcome to My Portfolio 👋</h1>
        <p>Hi! I'm <strong>Ciara Wilma C. Aring</strong>. Welcome to my personal portfolio website.</p>
      </main>
      <FooterPage />
    </div>
  )
}

export default HomePage