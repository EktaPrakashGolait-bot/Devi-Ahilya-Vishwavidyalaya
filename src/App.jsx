import React, { useState } from 'react'
import Navbar from './component/Navbar/Navbar'
import Hero from './component/Hero/Hero'
import Programs from './component/programs/Programs'
import Title from './component/Tittle/Title'
import About from './component/About/About'
import Campus from './component/Campus/Campus'
import Testimonials from './component/Testimonials/Testimonials'
import Contact from './component/Contact/Contact'
import Footer from './component/Footer/Footer'
import Videoplayer from './component/Videoplayer/Videoplayer'

const App = () => {

  const [playState , setPlayState] = useState(false)
  return (
    <div >
      <Navbar/>
      <Hero/>
      <div className="container">
        <Title subTitle="Our PROGRAM" Title="What We Offer"/>
        <Programs/>
        <About setPlayState={setPlayState} />
        <Videoplayer playState={playState} setPlayState={setPlayState}/>
        <Title subTitle="Gallery" Title="Campus Pictures"/>
        <Campus/>
        <Title subTitle="Testimonials" Title="What The Students Says"/>
        <Testimonials/>
        <Title subTitle="Contact-Us" Title="Keep Touch With Us"/>
        <Contact/>
        <Footer/>
      </div>
     
    </div>
  )
}

export default App
