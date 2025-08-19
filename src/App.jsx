import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'; 
import 'bootstrap-icons/font/bootstrap-icons.css';
import Header from './Components/Header';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Shop from './Pages/Shop';
import ShopCategory from './Pages/ShopCategery';
import Cart from './Pages/Cart';
import LoginSignup from './Pages/LoginSignup';
import Footer from './Footer/Footer';
import men_banner from './assets/men_banner.jpg'
import Women_banner from './assets/women_banner.jpg'
import kids_banner from './assets/kids_banner.jpg'






function App() {
  return(  
  <div>
    <BrowserRouter>
     <Header/>
     <Routes>
      <Route path="/" element={<Shop/>}/>
      <Route path="/Men" element={<ShopCategory banner={men_banner}category="Men"/>} />
      <Route path="/Women" element={<ShopCategory banner={Women_banner}category="Women"/>}/>
      <Route path="/Kids" element={<ShopCategory banner={kids_banner}category="Kids"/>}/>

      <Route path="/Cart"element={<Cart/>}/>
      <Route path="/login" element={<LoginSignup/>}/>
     </Routes>
     <Footer/>
    </BrowserRouter>

   
  </div>
  )
  }

  

export default App
