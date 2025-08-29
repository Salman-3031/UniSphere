import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Program from './components/Programs/Program'
import About from './components/About/About'
import Gallery from './components/Gallery/Gallery'
import Testimonial from './components/Testimonials/Testimonial'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import VideoPlayer from './components/Video Player/VideoPlayer'



const App = () => {
    const [playState, setplayState] = useState(false)

  return (
    <div>
      <Navbar/>
      <Hero/>
      <Program/>
      <About setplayState={setplayState}/>
      <Gallery/>
      <Testimonial/>
      <Contact/>
      <Footer/>
      <VideoPlayer playState={playState} setplayState={setplayState}/>
    </div>
  )
}

export default App