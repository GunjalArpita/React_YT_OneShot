import React from 'react'
import { Route,Routes } from 'react-router-dom'
import About from './pages/About'
import Product from './pages/Product'
import Contact from './pages/Contact'
import Ex1 from './components/Ex1'

const App = () => {
  return (
    <div>
      <Ex1></Ex1>
      <Routes>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/product' element={<Product/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
    </div>
  )
}

export default App