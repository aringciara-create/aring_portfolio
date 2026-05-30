import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function AboutPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ padding: '40px', minHeight: '80vh' }}>
        <h1>About Me</h1>
        <p>Hi! I'm <strong>Ciara Wilma C. Aring</strong>, a passionate student taking up Integrative Programming and Technology.</p>
        <p>I love building web applications and learning new technologies.</p>
      </main>
      <FooterPage />
    </div>
  )
}

export default AboutPage