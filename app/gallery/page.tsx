import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function GalleryPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ padding: '40px', minHeight: '80vh' }}>
        <h1>Gallery</h1>
        <p>Here are some of my memorable photos and moments.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginTop: '20px' }}>
          <div style={{ background: '#ccc', height: '150px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            Photo 1
          </div>
          <div style={{ background: '#ccc', height: '150px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            Photo 2
          </div>
          <div style={{ background: '#ccc', height: '150px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            Photo 3
          </div>
        </div>
      </main>
      <FooterPage />
    </div>
  )
}

export default GalleryPage