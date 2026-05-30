import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function HobbiesPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ padding: '40px', minHeight: '80vh' }}>
        <h1>Hobbies</h1>
        <ul>
          <li>Reading books</li>
          <li>Listening to music</li>
          <li>Watching movies</li>
          <li>Coding personal projects</li>
          <li>Traveling</li>
        </ul>
      </main>
      <FooterPage />
    </div>
  )
}

export default HobbiesPage