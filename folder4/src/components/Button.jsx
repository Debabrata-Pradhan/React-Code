import React from 'react'
import MainBody from './MainBody'
const Button = () => {
  return (
    <div>
      <button onClick={()=>counterFn(count+1)}>Add to cart</button>
    </div>
  )
}

export default Button
