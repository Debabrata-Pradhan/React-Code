import React from 'react'
import './card.css'
const Card = (props) => {
  return (
    <div className='card'>
      <img src={props.img} alt="" /> 
      <h1>{props.name}</h1>
      <p>The 2025 BMW M5 is a high-performance hybrid sedan combining a 4.4L twin-turbo V8 with an electric motor to produce a massive 727 hp and 1,000 Nm of torque.</p>  
    </div>
  )
}

export default Card;
