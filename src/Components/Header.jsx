import { useState } from 'react';
import './Header.css';
import { Link } from 'react-router-dom';



const Header = () => {

const[menu,setMenu]=useState('')

  return(
    <div className="container">
      <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 border-bottom">
       <h1>Diamond</h1>
        <div className="col-md-3 mb-2 mb-md-0">
          <a href="/" className="d-inline-flex link-body-emphasis text-decoration-none">
            <svg className="bi" width="40" height="32" role="img" aria-label="Bootstrap">
              <use xlinkHref="#bootstrap"></use>
            </svg>
          </a>
        </div>
        <ul className='nav-menu'>
          <li onClick={()=>{setMenu("Home")}}><Link style={{textDecoration:"none",color:"black"}}to="/">Home</Link>{menu==="Home" ? <hr/> : <></>}</li>
          <li onClick={()=>{setMenu("Men")}}><Link style={{textDecoration:"none",color:"black"}}to="/Men">Men</Link>{menu==="Men" ? <hr/> : <></>}</li>
          <li onClick={()=>{setMenu("Women")}}><Link style={{textDecoration:"none",color:"black"}}to="/Women">Women</Link>{menu==="Women" ? <hr/> : <></>}</li>
          <li onClick={()=>{setMenu("Kids")}}><Link style={{textDecoration:"none",color:"black"}}to="/Kids">Kids</Link>{menu==="Kids" ? <hr/> : <></>}</li>
        </ul>
        <div className="nav-login">
          <Link style={{textDecoration:"none"}} to="/login"><button>Login</button></Link>
        </div>
      
          
       <div className="cart">
<Link style={{textDecoration:"none",color:"black"}} to="/Cart">  <i className="bi bi-cart" style={{ fontSize: '1.5rem' }}></i></Link>
<div className="nav-count">0</div>

</div>
      
      
      </header>
    </div>
   
       
    
  )
};

export default Header;