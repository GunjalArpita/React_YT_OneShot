import React from 'react'
import Ex2 from './Ex2.jsx'
import { Link } from 'react-router-dom'
const Ex1 = (props) => {
  return (
    <>
  
    {/* <div>Ex1 {props.name}</div>
    <Ex2  userName={props.name}></Ex2> */}
    

    <Link to={'/'}>Home</Link>
     <Link to={'/about'}>About</Link>
     <Link to={'/product'}>Product</Link>

      </>
  )
}

export default Ex1