import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroSlider from '../components/Home/HeroSlider'
import HeroSlider_1 from '../components/Home/HeroSlider_1'
import ActionSection from '../components/Home/ActionSection'
import WelcomeSection from '../components/Home/WelcomeSection'
import InitiativeSection from '../components/Home/InitiativeSection'
import DonationImpact from '../components/Home/DonationImpact'
import EmotionalImpact from '../components/Home/EmotionalImpact'

function Home() {
  return (
    <>
    <Header />
    {/* <HeroSlider /> */}
    <HeroSlider_1 />
    <DonationImpact />
    <ActionSection />
    <EmotionalImpact />
    <WelcomeSection />
    <InitiativeSection />
    <Footer />
    </>
  )
}

export default Home