import React, { useActionState, useEffect, useState } from 'react'
import './App.css'; 


function App() {
  const[departure,setdeparture]=useState("");
  const[arrival,setarrival]=useState("");
  const[error,seterror]=useState("")
  const[searchitem,setsearchitem]=useState(null);
  const[flights,setflights]=useState([]);
  const handleSubmit=(e)=>{
    e.preventDefault();
    if(departure.length=== 0 || arrival.length===0){
      seterror("Kindly Enter the Correct IATA code");
    }
    setsearchitem({departureiata:departure,arrivaliata:arrival});
  }
  useEffect(()=>{
    const tracker=  async () => {
        const Url = "http://api.aviationstack.com/v1/flights";
        const ApiKey = "paste your key here";
        const requestUrl = `${Url}?access_key=${ApiKey}&dep_iata=${departure}&arr_iata=${arrival}&limit=10`;
        const data= await fetch(requestUrl);
        const official_data= await data.json();
        setflights(official_data.data);
        console.log(flights);
      }
      tracker();
  },[searchitem]);
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
      <label htmlFor="Departure"></label>
      <input type="text" id="Departure" 
      placeholder="Enter Arrival IATA CODE"
      value={departure} onChange={(e)=>{setdeparture(e.target.value)}}/>

      <label htmlFor="Arrival"></label>
      <input type="text" id="Arrival" 
      placeholder='Enter Arrival IATA CODE'
      value={arrival} onChange={(e)=>{setarrival(e.target.value)}}/>
      <button type="submit">Submit</button>
      </form>
      <div className="error">
          {error}
      </div>
        
      <div className="flights">
        {flights.map((flight, index) => (
          
          <div className="flight-card" key={index}>
            <p>From: {flight.departure.airport} ({flight.departure.iata})</p>
            <h3>{flight.airline.name} - {flight.flight.iata}</h3>
            <p>Status: {flight.flight_status}</p>
            
            <p>To: {flight.arrival.airport} ({flight.arrival.iata})</p>
          </div>
        ))}
      </div>

    </div>
  )
}

export default App