import { useState } from "react";

function Namee(){
    const[name,cname]=useState("");
    const[age,cage]=useState("");
    const[dep,cdep]=useState("");
    const[choss,cchoss]=useState("")
    return(<div>
        
        <input type="text"  value={name} 
        onChange={(e)=>cname(e.target.value)}/>
<input type="number" onChange=
{(e)=>cage(e.target.value)} />
<p>name:{name}</p>
<p>age:{age}</p>
<select onChange={(e)=>cdep(e.target.value)}>
    <option value=""></option>
    <option value="cs">cs</option>
    <option value="it">it</option>
    <option value="se">sf</option>

</select>
<input type="r" />
<p>{dep}</p>
<label><input type="radio" name="o" value="firsr" onChange=
{(e)=>cchoss(e.target.value)}/>first yer</label>
    
    <label><input type="radio" name="o" value="four" onChange=
{(e)=>cchoss(e.target.value)}/>fourth yer</label>
<label><input type="radio" name="o"  value="seco" onChange=
{(e)=>cchoss(e.target.value)}/>thered year</label>
<label><input type="radio" name="o" value="first" onChange=
{(e)=>cchoss(e.target.value)}/>second year</label>
    <p>fff:{choss}</p>
    
    </div>)
    
}
export default Namee;