import React from 'react'
import "./header.css"
import { PiFilmSlateDuotone } from 'react-icons/pi';
const Header = () => {
  return (
    <div className='hed'>
        <div className='icon'>
            < PiFilmSlateDuotone />
        </div>
        
        <h1 className='header'> MOVIE APP</h1>
    </div>
  )
}

export default Header
