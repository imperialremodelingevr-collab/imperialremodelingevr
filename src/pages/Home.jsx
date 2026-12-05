import Hero from '../components/Hero'
import Services from '../components/sections/ServicesSection'
import Explore from '../components/sections/ExploreSection'
import CtaBand from '../components/sections/CtaBand'
import ScrollStory from '../components/ScrollStory'

export default function Home() {
  return (
    <>
      <Hero />
      <Services rail />
      <Explore />
      <ScrollStory />
      <CtaBand />
    </>
  )
}
