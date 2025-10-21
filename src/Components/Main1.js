import React from 'react'
import './Main1.css'

function Main1({parti}) {
    console.log(parti)

    if (!parti || !parti.image) {
    return <div>No show selected or image not available</div>;
  }

  return (
    <> 
    <div id='container1'>


          {parti && parti.image ? (
  <div
        id='mpic2'
        style={{
          width: "500px",
          height: "700px",
          backgroundImage: `url(${parti.image.original})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }} > </div>
         ) : (<div>
          "Movie not selected"</div> 
        )}
     
      <div id='main2'>
    <div id='name2'>{parti.name}</div>
    <div id='d2'>
           <h4>{parti.summary} </h4>

   <h4><span> Language:  </span>{parti.language} </h4>
    <h4><span> Time:   </span>{parti.averageRuntime}min </h4>
 <h4><span> country:   </span>{parti.network.country.name} </h4>
    <h4><span> official site:  </span>"{parti.officialSite}" </h4>
       <h4><span> Ratings:  </span>{parti.rating.average} </h4>
          <h4><span> Premeird:  </span>{parti.premiered} </h4>
                    <h4><span> Genres:  </span>{parti.genres[0]} </h4>
          <h4><span> Ended:  </span>{parti.ended} </h4>
                    <h4><span> external:  </span>{parti.externals.thetvdb} </h4>






    </div>


      </div>
        
        
        
        
        
        
        
        
        
        </div> 
</>
  )
}

export default Main1