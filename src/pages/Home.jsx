import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroSlider from '../components/Home/HeroSlider'
import HeroSlider_1 from '../components/Home/HeroSlider_1'
import ActionSection from '../components/Home/ActionSection'
import WelcomeSection from '../components/Home/WelcomeSection'

function Home() {
  return (
    <>
    <Header />
    {/* <HeroSlider /> */}
    <HeroSlider_1 />
    <ActionSection />
    <WelcomeSection />
    <Footer />
    </>
  )
}

export default Home