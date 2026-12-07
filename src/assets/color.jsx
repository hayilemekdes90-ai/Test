import { useState } from "react";
import "./go.css"
function Color(){
    const[color,chcolor]=useState("red")
 return(<div><div><h1>color picker</h1></div>
 <div className="chang" >
    <div id="box" style={{backgroundColor:color}}><p>{color}</p></div>
 <input type="color" value={color} onChange={(e)=>chcolor(e.target.value)}/></div></div>
 )  
}
export default Color;