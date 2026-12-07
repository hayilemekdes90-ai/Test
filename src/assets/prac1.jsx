import { useState } from "react";
import "./prac.css"
function Number(){
    const[a,b]=useState(0);
    const inc=()=>{
b(a+1)
    }
    const res=()=>{
        b(0)
    }
    const der=()=>{
        b(a-1)
    }
    return(
        <div className="continor"><div className="but"> <button>{a}</button></div>
           <div className="chang"><button onClick={inc}>increas</button>
<button className="mid"  onClick={res}>restart</button>
<button onClick={der}>dec</button>
           
           </div>
           
        </div>
    )

}
export default Number;