

function Greet(){
    const food=[{name:"sanbusa",like:123},
        {name:"bread", like:234},
        {name:"donat",like:789},
        {name:"engera",like:709},
        {name:"apple",like:200}]
    const sep=food.map(ele=><li key={ele.like}>{like.ele}</li>)
   // const sort=food.sort((a,b)=>{a.name.l
   // ocaleCompare
   // (b.name)})
return(<div>

<ol>{sep}</ol>
</div>)
}
export default Greet;