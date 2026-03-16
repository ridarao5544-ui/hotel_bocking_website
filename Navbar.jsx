import React from "react";
import { useState,useEffect } from 'react';
import { FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";
import Destpage from "./Destpage/Dest.jsx";
import Roomcards from "./Destpage/Roomcards";
import HotelPage from "./Hotels/Hotel";
import Subhotel from "./Hotels/Subhotel";


const Navbar = () => {
  const [store, setStore]=useState([])
  const[data,setData]=useState("")
  const getData=(e)=>{
    setData(e.target.value)

  }
 
  // let filterOut=store.filter((curValue)=>{
  //   return curValue.name.toLowerCase().includes(data)
  // })
  return (
    <div className="cont">
      <nav className="navbar">
        <div className="navbar-logo">QuickStay</div>
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/destinations">Destinations</Link></li>
          <li><Link to="/hotels">Hotels</Link></li>
          <li><Link to="#contact">Contact</Link></li> 

           <Link to="/login">
          <button className="login-btn">Login</button>
        </Link>
        </ul>
         <div className="navbar-search">
{/*<input type="text" placeholder="Search here..." />
  
          {
           filterOut.map((cur)=>{
              return(
                <div className="List">
                  <p>{cur.name}</p>
                    <p>{cur.budget }</p>
                  <p>{cur.location}</p>
                  <img src={cur.img}/>
                </div>
              )
            })
          }
          <button className="search-btn">
            <FiSearch className="search-icon" />
          </button>*/}
        </div> 
      </nav>
    </div>
  );
};

export default Navbar;