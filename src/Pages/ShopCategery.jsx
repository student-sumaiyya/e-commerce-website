import { useContext } from 'react';
import './CSS/Shopcategory.css'
import { ShopContext } from '../Context/ShopContext';
import Item from '../Components/Item';


const ShopCategory=(props)=>{

const {all_product}= useContext(ShopContext)

  return(
    <div className="shop-category">
      <img className='banner' src={props.banner} alt="" />
     
      <div className='shopcategory-product'>
        {all_product.map((item,i)=>{
          if (props.category===item.category){
          return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>} else{
            return null;
          }
        })}
      </div>
      <div className="loadmore">
        Explore More
      </div>
    </div>
 


  )
};

export default ShopCategory