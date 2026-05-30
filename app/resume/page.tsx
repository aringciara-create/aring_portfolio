import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function ResumePage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ padding: '40px', minHeight: '80vh' }}>
        <h1>Resume / CV</h1>
        <p>Here is a summary of my resume:</p>

        <h2>Personal Information</h2>
        <p><strong>Name:</strong> Ciara Wilma C. Aring</p>
        <p><strong>Email:</strong> Aringciara@gmail.com</p>
        <p><strong>Location:</strong> Philippines</p>

        <h2>Education</h2>
        <p><strong>Bachelor of Science in Information Technology</strong><br />
        Your School Name – 2022 to Present</p>

        <h2>Skills</h2>
        <p>HTML, CSS, JavaScript, React, Next.js, TypeScript</p>

        <h2>Experience</h2>
        <p>Add your work or internship experience here.</p>
      </main>
      <FooterPage />
    </div>
  )
}

export default ResumePage