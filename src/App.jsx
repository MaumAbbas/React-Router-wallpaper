import React from 'react'
import { fetchPhotos } from './api/mediaApi'

const App = () => {
  return (
    <div className='h-screen w-full bg-black text-white'>
      hello
      <button className='bg-amber-200 text-amber-700'
      onClick={async ()=>{ 
        try {
          const data = await fetchPhotos('cat')
          console.log(data)
        } catch (error) {
          console.error(error)
        }
      }}
      >Get Photos</button>
      
    </div>
  )
}

export default App
