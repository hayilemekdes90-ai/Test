
import { useState } from "react"
function Project(){
    const{c,cc}=useState("red")
    
    return(<div style={{backgroundColor:c}}>
     <header><h1>haymii heare stayll</h1>
<input type="button" onClick={()=>cc("black")} /></header>
    </div>)
}
export default Project;