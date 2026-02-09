import React from 'react'

const Header = () => {
  return (
    <div >
      <img src="https://blog.logomyway.com/wp-content/uploads/2022/01/NVIDIA-logo.png" alt="NVIDIA" height={10} />
      <input type="text" placeholder='Search Here'/>
      <nav className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ' >
        <a href="#">Shop</a>
        <a href="#">Drivers</a>
        <a href="#">Support</a>
      </nav>
      <nav id='nav2'>
        <a href="#">All Drivers</a>
        <a href="#">GeForce Drivers</a>
        <a href="#">Networking Drivers</a>
      </nav>
    </div>
  )
}

export default Header
