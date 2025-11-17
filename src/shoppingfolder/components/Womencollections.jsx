import { div } from 'framer-motion/client'
import React from 'react'

const Womencollections = (props) => {
    const{title,image1, image2, image3, image4, image5, image6}=props.ladiesFashion
  return (
    <div>
         <div>
            <img className='bannerbox2' src="/assets/banner2.png" alt="banner2" />
            
        </div>
      
    <div className='menimages'>

      <h2>{title}</h2>
     
      <div>
        <img src={image1} alt="title" />
        <img src={image2} alt="title" />
        <img src={image3} alt="title" />
      </div>
      <div>
        <img src={image4} alt="title" />
        <img src={image5} alt="title" />
        <img src={image6} alt="title" />
      </div>
    </div>
    </div>
  )
}

export default Womencollections