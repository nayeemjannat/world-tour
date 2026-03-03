import React, { useState } from 'react';
import './Country.css'
const Country = ({country, handelvisitedCountries}) => {
 const [visited,setVisited]= useState(false);
    // console.log(country.name.common)
   
    const handelvisited =()=>{
//         if(visited){
// setVisited(false)
//         }
//         else{
//             setVisited(true)
//         }
// ----------------------------------------
        // setVisited(visited? false:true);
        // -----------------------------------
setVisited(!visited);
handelvisitedCountries(country)
    }
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
           <h3>Name: {country.name.common}</h3> 
           <p>Population: {country.population.population}</p>
           <p>Area:{country.area.area} {country.area.area > 300000 ? "Big Country" : 'Small country'}</p>
           <button onClick={handelvisited}>
       {visited? 'Visited': 'Not Visited'}

           </button>
        </div>
    );
};



export default Country;