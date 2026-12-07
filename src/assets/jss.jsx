import { useState } from "react"
import data from"./data.js"
import "./sttaylll.css";
export default function Test(){
    const[sele,chan]=useState();
    
    const chose=(getid)=>{
        chan(getid===sele ? null:getid)
    }

    return(
        <div>
<h1>it is simple quation about your self</h1>
<div >
{
  data && data.length >0 ?
    data.map(datae=>
<div id="qu" onClick={()=>chose(datae.id)}>{datae.id} {datae.quation}<div>
<span>+</span>    {
        sele===datae.id ? <div id="an">{datae.answrer}</div> : 
        <div></div>
    }
</div>
</div>)  :<div><p>data is not found</p></div>
    
}
</div>

<input type="button" value="log in" id="log

" />


        </div>
    )
}
