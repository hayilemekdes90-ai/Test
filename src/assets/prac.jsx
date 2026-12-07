import { useState } from "react"

function Practic(){
    const[d,b]=useState("red")
    function cha(){
        b("blue")
    }
    return(<div>
<h1 style={{backgroundColor:d}} >mekdes</h1>
<button onClick={cha}>change</button>

    </div>)
}
export default Practic