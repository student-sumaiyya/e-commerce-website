
import Hero from "../Hero/Hero";
import NewCollections from "../NewCollections/NewCollections";
import Newsletter from "../Newsletter/Newsletter";
import Offers from "../Offers/Offers";
import Popular from "../Popular/Popular";

const Shop = ()=>{
  return(
    <div>
      <Hero/>
      <Popular/>
      <Offers/>
      <NewCollections/>
      <Newsletter/>
   
    </div>
  )
};

export default Shop