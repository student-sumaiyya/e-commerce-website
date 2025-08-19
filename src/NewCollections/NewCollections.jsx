import'./NewCollections.css'
import NewCollections_data from '../assets/Newcollections'
import Item from '../Components/Item';
const NewCollections = () => {
  return (
    <div className="NewCollections">
      <h2>NewCollections</h2>
      <hr />
      <div className="Collections">
        {NewCollections_data.map((item,i)=>{
          return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
        })}
      </div>
    </div>
  );
};

export default NewCollections;