import React, { useState } from 'react'
import { fetchPhotos, fetchVedios, fetchGifs } from './api/mediaApi'

const App = () => {
  const [gifs, setGifs] = useState([])

  return (
    <div className='min-h-screen w-full bg-black text-white p-6'>
      <h1 className='text-2xl mb-6'>Media App</h1>

      {/* Photos Button */}
      <button
        className='bg-green-400 text-black px-4 py-2 ml-6'
        onClick={async () => {
          try {
            const data = await fetchPhotos('cat')
            console.log(data)
          } catch (error) {
            console.error(error)
          }
        }}
      >
        Get Photos
      </button>

      {/* Videos Button */}
      <button
        className='bg-blue-400 text-black px-4 py-2 ml-6'
        onClick={async () => {
          try {
            const data = await fetchVedios('cat')
            console.log(data)
          } catch (error) {
            console.error(error)
          }
        }}
      >
        Get Videos
      </button>

      {/* GIF Button */}
      <button
        className='bg-pink-400 text-black px-4 py-2 ml-6'
        onClick={async () => {
          try {
            const data = await fetchGifs('cat')
            console.log(data)
            setGifs(data.data) // important: Giphy data is inside .data
          } catch (error) {
            console.error(error)
          }
        }}
      >
        Get GIFs
      </button>

      {/* GIF Display Section */}
      <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mt-8'>
        {gifs.map((gif) => (
          <img
            key={gif.id}
            src={gif.images.fixed_height.url}
            alt={gif.title}
            className='rounded-lg'
          />
        ))}
      </div>
    </div>
  )
}

export default App