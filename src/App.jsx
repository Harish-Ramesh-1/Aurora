import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { useLenis } from './hooks/useLenis'
import Navbar          from './components/Navbar'
import Hero            from './components/Hero'
import About          from './components/About'
import Events         from './components/Events'
import Tracks         from './components/Tracks'
import Timeline       from './components/Timeline'
import FAQ            from './components/FAQ'
import Footer         from './components/Footer'
import IdeaPitchingPage  from './pages/IdeaPitchingPage'
import DebatePage        from './pages/DebatePage'
import PosterMakingPage  from './pages/PosterMakingPage'
import BuildathonPage from './pages/BuildathonPage'
import HackathonRegistration from './pages/HackathonRegistration'
import OtherEventsRegistration from './pages/OtherEventsRegistration'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'

function AppContent() {
  useLenis()

  return (
    <div className="min-h-screen dark:bg-d-bg bg-l-bg transition-colors duration-500">
      <Navbar   />
      <main>
        <Hero     />
        <About    />
        <Events   />
        <Tracks   />
        <Timeline />
        <FAQ      />
      </main>
      <Footer   />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppContent />} />
          <Route path="/events/idea-pitching" element={<IdeaPitchingPage />} />
          <Route path="/events/debate"        element={<DebatePage />} />
          <Route path="/events/poster-making" element={<PosterMakingPage />} />
          <Route path="/events/buildathon"    element={<BuildathonPage />} />
          <Route path="/events/hackathon/register" element={<HackathonRegistration />} />
          <Route path="/events/:eventId/register" element={<OtherEventsRegistration />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
