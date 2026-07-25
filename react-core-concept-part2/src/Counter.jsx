import { useState } from "react"

export default function Counter(){
    const [count,setCount]=useState(0)
    const counterstyle={
        border:'2px solid red'
    }
    const handleadd=()=>{
        setCount(count+1);
    }
    return (
        <div style={counterstyle}>
            <h2>Count:{count}</h2>
            <button onClick={handleadd}>Add</button>
        </div>
    )
}