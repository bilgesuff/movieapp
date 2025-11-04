import React from 'react'
import "./subheader.css"

const Subheader = ({movies}) => {
  return (
    <div>
       <div className='subheader'>
          {movies?.map((movie)=>(
            <div key = {movie.imdbID} className='moviecard'>
                <img src={movie.Poster}/>
                <h3>{movie.Title}</h3>
                <p>{movie.Year}</p>
            </div>
          ))}
       </div>
    </div>
  )
}

export default Subheader
