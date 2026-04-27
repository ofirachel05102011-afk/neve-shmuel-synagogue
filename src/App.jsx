import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import PrayerTimesPage from './pages/PrayerTimesPage'
import TorahLessonsPage from './pages/TorahLessonsPage'
import BarMitzvahPage from './pages/BarMitzvahPage'
import GalleryPage from './pages/GalleryPage'
import DonationsPage from './pages/DonationsPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="prayer-times" element={<PrayerTimesPage />} />
        <Route path="torah-lessons" element={<TorahLessonsPage />} />
        <Route path="bar-mitzvah" element={<BarMitzvahPage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="donations" element={<DonationsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
