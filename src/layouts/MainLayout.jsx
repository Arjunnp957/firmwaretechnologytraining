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
      <Navbar />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
