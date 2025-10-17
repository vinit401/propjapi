import React from 'react'
import { CiSearch } from "react-icons/ci";
import { IoFilterOutline } from "react-icons/io5";
import { MdToggleOff } from "react-icons/md";
import { MdToggleOn } from "react-icons/md";


const Navbar = ({bgColor,color,toggleButton,toggle}) => {
  return (
    <nav className="nav_bar"  >
      <div className="logo" style={{
        backgroundColor :`${bgColor}`,
        color : `${color}`
      }}>NEW YORK
        <div onClick={toggleButton}>    
          {toggle ?(
            <MdToggleOn/>) : (<MdToggleOff/>
          )}    
          
          </div>
        
        </div>

      <div className="search" style={{
        backgroundColor :`${bgColor}`,
        color : `${color}`
      }}>
        <div className="left"><CiSearch /> Search here..</div>
        <div className="right"><IoFilterOutline /> Filters</div>
      </div>

      <div className="seller" style={{
        backgroundColor :`${bgColor}`,
        color : `${color}`
      }}>Become a Seller</div>
    </nav>
  )
}

export default Navbar
