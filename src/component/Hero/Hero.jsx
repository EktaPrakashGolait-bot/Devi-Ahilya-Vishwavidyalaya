import React from 'react'
import './Hero.css';
import darkArrow from '../../assets/darkArrow.png'

const Hero = () => {
  return (
    <div className='hero container'>
    <div className='hero-text'>
     <h1>Devi Ahilya Vishwavidyalaya </h1>
     <p>Devi Ahilya Vishwavidyalaya (DAVV) and Medi-Caps University,as well as national institutions like the Indian Institute of Technology (IIT) Indore</p>
    <button className='btn' >Explore more <img src={darkArrow} alt="" /> </button>
    </div>      
    </div>
  )
}

export default Hero
