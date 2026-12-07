import { useState } from "react";
import pic from "./coff.avif"
import "./koss.css"
function Practice(props){
return(
    <div className="div">
        <img src={pic} alt="coff" className="pic"/>
        <h1>swetty coffe{props.name}</h1>
        found in hayile resolt
<h3>price:{props.price}</h3>
<h5>quaity:{props.it ?"it have fresh":"it ot fresh"}</h5>
    </div>
)
}
Practice.defultprops={
    name:"mekdes",
    price:70,
    it:true
}
export default Practice