import { useState } from 'react'
import Products from './Products'

function MainBody() {
    const [count,setCount] = useState (0)
    const prod = [
        {
            'id':1,
            'Name':'BMW M5',
            'ImageURL':'https://media.zigcdn.com/media/model/2024/Jun/front-1-4-left-2061642087_930x620.jpg',
            'Price':'1.5 cr',
        },
        {
            'id':2,
            'Name':'BMW M8',
            'ImageURL':'https://car-images.bauersecure.com/wp-images/4300/bmwm8_ltt_100.jpg',
            'Price':'2.5 cr',
        },
        {
            'id':3,
            'Name':'BMW M3',
            'ImageURL':'https://windingroad.com/wp-content/uploads/autos_db/thumbnails/Photo_Feb_03_4_22_18_PM.jpg',
            'Price':'75 L',
        },
    ]
  return (
    <div>
        {
    prod.map((p) => (
        <Products 
            title={p.Name} 
            price={p.Price} 
            imageUrl={p.ImageURL} 
            key={p.id} 
            counterFn={setCount} 
            count={count}
        />
    ))
}
    </div>
  )
}

export default MainBody;
