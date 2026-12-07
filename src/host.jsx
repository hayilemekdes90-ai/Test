function Rost(props){
    const d=[1,2,3,4,5,6];
    const fos=d.filter(ele=>
       <li>{ele>3}</li> 
    )
    return(<div>
        <ol>{fos}</ol>
    </div>)
}
export default Rost;