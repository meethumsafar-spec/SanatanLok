import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import SignIn from './pages/Auth/SignIn'
import SignUp from './pages/Auth/SignUp'
import Forgot from './pages/Auth/Forgot'
import OurVideos from './pages/OurVideos'
import Gallery from './pages/Gallery'
import Campaigns from './pages/Campaign'
import CampaignDetails from './pages/CampaignDetails'
import LegalDoc from './pages/LegalDoc'
import ContactUs from './pages/ContactUs'
import NotFound from './pages/NotFound'
import OurTeam from './pages/OurTeam'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/auth/sign-in" element={<SignIn />} />
      <Route path="/auth/sign-up" element={<SignUp />} />
      <Route path="/auth/forgot-password" element={<Forgot />} />
      <Route path="/our-videos" element={<OurVideos />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/campaigns" element={<Campaigns />} />
      <Route path="/campaigns/:id" element={<CampaignDetails />} />
      <Route path="/legal" element={<LegalDoc />} />
      <Route path="/contact-us" element={<ContactUs />} />
      <Route path="/our-team" element={<OurTeam />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
   </>
  )
}

export default App
