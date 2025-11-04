import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/header';
import SearchButton from './components/searchButton'
import SubHeader from './components/subheader'
function App() {
  const [count, setCount] = useState(0)
  const[movies,setMovies] = useState ([]);
  return (
    <>
      <Header />
      <SearchButton setMovies={setMovies}/>
      <SubHeader movies ={movies} />
    </>
  )
}

export default App
