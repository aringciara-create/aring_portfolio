import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function EducationPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ padding: '40px', minHeight: '80vh' }}>
        <h1>Educational Background</h1>
        <ul>
          <li>
            <strong>College:</strong> Dalubhasaan ng Lungsod ng San Pablo
            <br />
            Bachelor of Science in Information Technology
            <br />
            2022 – Present
          </li>
          <li style={{ marginTop: '20px' }}>
            <strong>Senior High School:</strong> San Pablo Colleges
            <br />
            2020 – 2022
          </li>
          <li style={{ marginTop: '20px' }}>
            <strong>Junior High School:</strong> San Cristobal San Pablo City Laguna
            <br />
            2016 – 2020
          </li>
        </ul>
      </main>
      <FooterPage />
    </div>
  )
}

export default EducationPage