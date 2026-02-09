import Button from './Button.jsx';
import { useState } from 'react';
import './Count.css'
function Count(){
    const [count, setCount] = useState(0);
    return(
        <div className="main">
            <h2>{count}</h2>
            <Button onClick={() => setCount(count + 1)} icon= './plus.png' title= 'Increase'/>
            <Button onClick={() => setCount(count - 1)} icon= './minus.png' title= 'Decrease'/>
            <Button onClick={() => setCount(0)} icon= './reset.png' title= 'Reset'/>
        </div>
    )
}


export default Count
