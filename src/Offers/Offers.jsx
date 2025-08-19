import './Offers.css'
import boys_banner from '../assets/boys_banner.png'


const Offers = () =>{
  return(
    <div className="offers">
      <div className="offer-left">
        <h1>Exclusive</h1>
        <h2>Offers for you</h2>
        <p>Only on best sellers product</p>
        <button>Check Now</button>
      </div>
      <div className="offers-right">
        <img src={boys_banner} alt="" />
      </div>
    </div>
  )
};

export default Offers