import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function AchievementsPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ padding: '40px', minHeight: '80vh' }}>
        <h1>Achievements & Awards</h1>
        <ul>
          <li>
            <strong>Academic Excellence Award</strong> – Dalubhasaan ng Lungsod ng San Pablo, 2023
          </li>
          <li style={{ marginTop: '15px' }}>
            <strong>Best in Programming</strong> – Dalubhasaan ng Lungsod ng San Pablo 2023
          </li>
          <li style={{ marginTop: '15px' }}>
            <strong>Achievement 3</strong> – Top 3, 2020-2021
          </li>
        </ul>
      </main>
      <FooterPage />
    </div>
  )
}

export default AchievementsPage