import React from 'react'
import './About.css'
import about_img from '../../assets/about_img.png'
import play_icon from '../../assets/play_icon.png'
const About = ({setPlayState}) => {
  return (
    <div className='about'>
      <div className='about-left'>
      <img src={about_img}alt="" className='about_img'/>
        <img src={play_icon}alt="" className='play_icon' onClick={()=>{
          setPlayState(true)
        }}/>
        
      </div>
      <div className='about-right'>
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Devi Ahilya Vishwavidyalaya (DAVV)</h2>
        <p>Devi Ahilya Vishwavidyalaya (DAVV) and Medi-Caps University, as well as national institutions like the Indian Institute of Technology (IIT) Indore</p>
        <p>As the Vice Chancellor of this esteemed university, my commitment lies in achieving excellence across all facets of our operations to enhance the higher education experience for our students. I am dedicated to promoting academic distinction at DAVV. It is imperative to cultivate a culture of innovation, research, and ongoing improvement throughout the institution.</p>
        <p> Our priorities include modernizing the curriculum to reflect global trends and industry needs, fostering interdisciplinary programs, and integrating skill-based education</p>
      </div>
    </div>
  )
}

export default About
