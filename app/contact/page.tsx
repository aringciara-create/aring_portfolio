import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function ContactPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ padding: '40px', minHeight: '80vh' }}>
        <h1>Contact Me</h1>
        <p>Feel free to reach out to me through any of the following:</p>

        <ul>
          <li>
            <strong>Email:</strong> Aringciara@gmail.com
          </li>
          <li style={{ marginTop: '15px' }}>
            <strong>Facebook:</strong> https://www.facebook.com/ciara.canapearing
          </li>
          <li style={{ marginTop: '15px' }}>
            <strong>GitHub:</strong> github.com/yourusername
          </li>
          <li style={{ marginTop: '15px' }}>
            <strong>LinkedIn:</strong> linkedin.com/in/yourprofile
          </li>
        </ul>
      </main>
      <FooterPage />
    </div>
  )
}

export default ContactPage