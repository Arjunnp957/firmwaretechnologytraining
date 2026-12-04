import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import { colors } from './styles/theme'

const Home = lazy(() => import('./pages/Home'))
const Courses = lazy(() => import('./pages/Courses'))
const CourseDetail = lazy(() => import('./pages/CourseDetail'))
const About = lazy(() => import('./pages/About'))
const Placements = lazy(() => import('./pages/Placements'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

const loaderStyles = {
  wrapper: {
    display: 'flex',
    minHeight: '60vh',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.canvas,
  },
  inner: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.75rem',
  },
  spinner: {
    height: '2.25rem',
    width: '2.25rem',
    borderRadius: '9999px',
    border: `3px solid ${colors.border}`,
    borderTopColor: colors.primary,
  },
  label: {
    fontSize: '0.75rem',
    fontWeight: 500,
    color: colors.muted,
  },
}

function PageLoader() {
  return (
    <div style={loaderStyles.wrapper}>
      <div style={loaderStyles.inner}>
        <div
          className="anim-spin"
          style={loaderStyles.spinner}
          role="status"
          aria-label="Loading page"
        />
        <span style={loaderStyles.label}>Loading...</span>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="courses" element={<Courses />} />
          <Route path="courses/:slug" element={<CourseDetail />} />
          <Route path="about" element={<About />} />
          <Route path="placements" element={<Placements />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
