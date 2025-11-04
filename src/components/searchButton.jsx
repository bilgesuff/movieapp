import React, { useState } from 'react'
import "./searchButton.css"
const SearchButton = ({setMovies}) => {
    const[input,setInput] = useState(" ");

    const fetchApi = async () => {
        const response = await fetch(
            `https://www.omdbapi.com/?apikey=391c7534&s=${input} `
        )
        const data= await response.json();
        setMovies(data.Search);
          
    }

  return (
    <div className='searchbutton'>
       <input 
          type='text'
          className='searchinput'
          placeholder='Film/Series'
          onChange= {(e) => setInput(e.target.value)}
       />
       <button className='search-btn' onClick={fetchApi}> Ara</button>
    </div>
  )
}

export default SearchButton
