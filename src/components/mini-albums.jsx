import {useState} from "react";
import './styles/mini-albums.css'

function Album(){
    const albums=["HOTIN","JOJO"]
    const img=["https://thf.bing.com/th/id/OIP.dYEggANeJ6SpwE_faSbeLwHaHa?w=176&h=180&c=7&r=0&o=7&cb=thfc1falcon2&dpr=1.3&pid=1.7&rm=3","https://thf.bing.com/th/id/OIP.xi9zhwbA7VybWMqEBPZ8NwHaHa?w=164&h=180&c=7&r=0&o=7&cb=thfc1falcon2&dpr=1.3&pid=1.7&rm=3"]
    const [album, setAlbum] = useState(0);
    return (
        <>
           <div className="album">

               <h2>Альбоми</h2>
               <h3>{albums[album]}</h3>
               <img src={img[album]} alt=""/>
                <div className="change">
                    <button
                    onClick={()=>{
                        if (album === 1){
                            setAlbum(0);
                        }
                    }
                    } className="option"> pervious</button>
                    <button onClick={()=>{

                        if (album === 0){
                            setAlbum(1);
                        }

                    }} className="option"> next</button>
                </div>


           </div>



        </>
    )

}

export default Album;