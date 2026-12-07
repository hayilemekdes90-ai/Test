import { useState } from "react"
const Update=()=>{

const[a,b]=useState({namee:"mosko",
    year:2024,product:"lemu"}
)
const movice=(event)=>{
   b(car => ({...car,namee:event.target.value}))
}
const year=(event)=>{
  b( c =>({ ...c,year:event.target.value}))
}
const product=(event)=>{
   b(c=>({ ...c,product:event.target.value}))
}

    return(<div>
        <h3>lovely movice :{a.namee}</h3>
        <h3>lovely movice year:{a.year}</h3>
        <h3>lovely movice produse by:{a.product} </h3>
        <input type="text" onChange={movice} /><br /><br />
        <input type="number" onChange={year}/><br /><br />
        <input type="text" onChange={product}/>
    </div>)
}
export default Update;