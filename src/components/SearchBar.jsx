import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

function SearchBar() {
    const[text , setText]=useState('')
    
    const dispatch = useDispatch()

    const submitHandler =(e)=>{
         e.preventDefault()
         dispatch(setQuery(text))
         setText('')
    
    }

    
  return (
    <div>
        <form onSubmit={ (e)=>{
            submitHandler(e)
        }} className='flex gap-5 py-10 px-30 bg-gray-400'>
            <input 
            type="text"
            value={text}
            onChange= { (e)=>{
                setText(e.target.value)
            }}
            required
            className='w-full border-2 px-10 text-xl  rounded outline-none'
            />

            <button className='border-2 px-6 py-3 rounded text-xl outline-none'>Search</button>
        </form>
    </div>
  )
}

export default SearchBar
