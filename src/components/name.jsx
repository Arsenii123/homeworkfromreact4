import {useState} from "react";
import './styles/name.css'
const band= {
    name: "Kalush Orchestra",
    img:"https://thf.bing.com/th/id/OIP.1hD0w6fpDzwWU6cLUdU62QHaD5?w=317&h=180&c=7&r=0&o=7&cb=thfc1falcon2&dpr=1.3&pid=1.7&rm=3",
    info:"Популярна українська поп-группа яка створена з 2021"

}
function Name(){
    const [information,setInfo]=useState(false);
    return (
        <>
            <div className="Name">
                 
                <img src={band.img} alt=""/>
                <h1>{band.name}</h1>
                {information && <More />}{/* render  */}
                <button onClick={()=>{
                   information===false ? setInfo(true) : setInfo(false);

                }} className="more">...</button>


            </div>

        </>
    )
}
function More(){
    return <p>{band.info}</p>

}
export default Name