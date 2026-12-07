import { useState } from "react"
function Add(){
    const[v,d]=useState("")
const gooal=(event)=>{
d(event.target.value)
}


    return(<div><h1>order</h1>
    <hr />
    <h4 onChange={gooal}>{v}</h4>

    <input type="text" />
    
    <button onClick={gooal}>goss</button>
    
    </div>)
}
export default Add