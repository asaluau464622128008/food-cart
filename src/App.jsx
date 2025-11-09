
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { Header } from './component/Header';
import { Home } from './component/Home';
import { Cart } from './component/Cart';
import './App.css';
import { useState, useContext, createContext } from 'react';

export const cartContext = createContext();

function App() {
    const [cart, setCart] = useState([])

  return (
    <cartContext.Provider value={{cart, setCart}}>

      <BrowserRouter>
        <div>
          <Header cart={cart}/>
            <div className='container'>
              <Routes>
                <Route path='/' element={<Home />}/>
                <Route path='/Cart' element={<Cart />}/>
              </Routes>
            </div>
        </div>
      </BrowserRouter>
      
    </cartContext.Provider>
  )
}

export default App
