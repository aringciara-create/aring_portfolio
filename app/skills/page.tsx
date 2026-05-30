import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function SkillsPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ padding: '40px', minHeight: '80vh' }}>
        <h1>Skills</h1>
        <ul>
          <li>HTML & CSS</li>
          <li>JavaScript</li>
          <li>React / Next.js</li>
          <li>TypeScript</li>
          <li>Git & GitHub</li>
        </ul>
      </main>
      <FooterPage />
    </div>
  )
}

export default SkillsPage