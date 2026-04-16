import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import PageWrapper from '../components/ui/PageWrapper'
import UserLogin from '../UserLogin'
import UserRegistration from '../UserRegistration'
import PartnerLogin from '../PartnerLogin'
import PartnerRegistration from '../PartnerRegistration'
import Home from '../general/Home'
import Createfood from '../food-partner/Createfood'
import CategoryPage from '../general/CategoryPage'
import Search from '../search'
import Tracker from '../general/Tracker'
import Settings from '../general/Settings'

export default function AppRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/user-login" element={<PageWrapper><UserLogin /></PageWrapper>} />
        <Route path="/user-registration" element={<PageWrapper><UserRegistration /></PageWrapper>} />
        <Route path="/createfood" element={<PageWrapper><Createfood /></PageWrapper>} />
        <Route path="/partner-login" element={<PageWrapper><PartnerLogin /></PageWrapper>} />
        <Route path="/partner-registration" element={<PageWrapper><PartnerRegistration /></PageWrapper>} />
        <Route path="/category" element={<PageWrapper><CategoryPage /></PageWrapper>} />
        <Route path="/search" element={<PageWrapper><Search /></PageWrapper>} />
        <Route path="/tracker" element={<PageWrapper><Tracker /></PageWrapper>} />
        <Route path="/settings" element={<PageWrapper><Settings /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  )
}
