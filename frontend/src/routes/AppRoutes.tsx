import { Routes, Route, Navigate } from 'react-router-dom'
import UserLogin from '../UserLogin'
import UserRegistration from '../UserRegistration'
import PartnerLogin from '../PartnerLogin'
import PartnerRegistration from '../PartnerRegistration'
import Home from '../general/Home'
import { useNavigate } from 'react-router-dom'
import Createfood from '../food-partner/Createfood'
export default function AppRoutes() {
  return (
    <Routes>
   
      <Route path="/" element={<Navigate to="/user-login" replace />} />
      <Route path="/user-login" element={<UserLogin />} />
      <Route path="/user-registration" element={<UserRegistration />} />
      <Route path="/createfood" element={<Createfood />} />
      <Route path="/partner-login" element={<PartnerLogin />} />
      <Route path="/partner-registration" element={<PartnerRegistration />} />
    </Routes>
  )
}
