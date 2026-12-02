import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

function Sumit() {
    const [user,setuser]=useState([]);
    const getdata=async()=>{
      const response= await fetch("https://api.github.com/users?per_page=100")
      const lalit= await response.json();
      console.log(lalit);
      setuser(lalit);
    }
    // useEffect(()=>{
    //     getdata()  
    // },[])
    try {
         getdata()  
    } catch (error) {
        
    }
  return (
    <div>
      
        <ul>
        {user.map((curele)=>{
            return(
                 <li>{curele}</li>
            )
           
        })}
        </ul>
      
    </div>
  )
}

export default Sumit;
