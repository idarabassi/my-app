"use client"

import {useState,useEffect} from 'react';


const userprofile = () =>{
     

    const[user,setUser] = useState([]);
    const[loading, setLoading] = useState(true);

    const fetchuser = async() =>{
       try{
        const response =await fetch('api/share')
        const data =await response.json();
       }  catch{}
    }
    
    return(
        <div className="container mt-7">
            user profile page
        </div>
    )
}


export default userprofile;