import React, { useState } from 'react'
import { fetchPhotos, fetchVedios, fetchGifs } from './api/mediaApi'
import SearchBar from './components/SearchBar'
import Tabs from './components/Tabs'
import ResultGrid from './components/ResultGrid'

const App = () => {
  const [gifs, setGifs] = useState([])

  return (
   <>
   <SearchBar/>
   <Tabs />
   <ResultGrid />
   </>
  )
}

export default App