import React from 'react'
import './Campus.css'
import gallery_img1 from '../../assets/gallery_img1.png'
import gallery_img2 from '../../assets/gallery_img2.png'
import gallery_img3 from '../../assets/gallery_img3.png'
import gallery_img4 from '../../assets/gallery_img4.png'
import darkArrow from '../../assets/darkArrow.png'

const Campus = () => {
  return (
    <div className='campus'>
      <div className='gallery'>
      <img src={gallery_img1} alt="" />      
      <img src={gallery_img2} alt="" />     
      <img src={gallery_img3} alt="" />     
      <img src={gallery_img4} alt="" />      
      </div>
      <button className='btn dark-btn'>See More Here <img src={darkArrow} alt="" /></button>
    </div>
  )
}

export default Campus
