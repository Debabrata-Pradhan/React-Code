import React from 'react'
import { ShoppingBag } from 'lucide-react'
import count from './MainBody'
import onClick from './Button.jsx'
const Header = () => {
  return (
    <div>
      <h1>Fake-Car</h1>
      <ShoppingBag />
      <span >{count}</span>
     

    </div>
  )
}

export default Header
