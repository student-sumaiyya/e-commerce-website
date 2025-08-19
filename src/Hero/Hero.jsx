import './Hero.css'
import hero_image from '../assets/hero_image.png'

const Hero =()=>{
  return(
    <div className='hero'>
      
      <div className="hero-right">
        <img src={hero_image} height="200px" />
      </div>
    </div>
  )
};

export default Hero