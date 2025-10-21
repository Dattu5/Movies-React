import React from 'react'
import { useState,useEffect } from 'react'
import './Main.css'
import { Navigate, useNavigate } from 'react-router-dom'
   
function Main( {parti ,setparti} ) {
  const Buttons=["All","Drama","Comedy","Action","Science-Fiction","Thriller","Horror","Romance","Fantasy","Adventure","Supernatural","Mystery","Anime","Family","MedicalCrime"]
const [first, setfirst] = useState([])
  const [filtered, setFiltered] = useState([]);
 const navigate=useNavigate();


  
  useEffect(() => {
   async function api(){
    let promise= await fetch('https://api.tvmaze.com/shows')
    let data= await promise.json();
    console.log(data[0])
    setfirst(data)
  }
       api()
 
  }, [])
  

function run(category){
     if (category === "All") {
        setFiltered([])
      } else {
      let result = first.filter(show =>
        show.genres.includes(category)
      );
      setFiltered(result);
       console.log(result)
    }

}

function Change(value){
navigate('/main1')
setparti(value)


}
  return (

     <>
     <div id='nav'>
  {Buttons.map((value, index) => (
      <button onClick={()=>run(value)} key={index}>{value}</button>
    ))}
</div>


 <div id='container'>
  {(filtered.length > 0 ? filtered : first).map((value, index) => (
    <div key={index} id='main'onClick={()=>Change(value) }> 
      <div
        id='mpic'
        style={{
          width: "300px",
          height: "400px",
          backgroundImage: `url(${value.image.original})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      ></div>
      <div id='mname'>{value.name}</div>
      <div id='mdis'>
        {value.genres[0]} | {value.runtime ? value.runtime + " min" : "N/A"}
      </div>
    </div>
  ))}
</div>
   </>
  )
}

export default Main