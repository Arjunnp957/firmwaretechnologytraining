import { Outlet } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import ScrollToTop from '../components/common/ScrollToTop'
import { colors } from '../styles/theme'

const layoutStyle = {
  display: 'flex',
  minHeight: '100vh',
  flexDirection: 'column',
  overflowX: 'clip',
  backgroundColor: colors.canvas,
  color: colors.secondary,
}

export default function MainLayout() {
  return (
    <div style={layoutStyle}>
      <ScrollToTop />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} style={{ flex: 1, outline: 'none' }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
