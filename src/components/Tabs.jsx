import React, { useState } from 'react'
import {setActiveTabs}   from '../redux/features/searchSlice'
import { useDispatch, useSelector } from 'react-redux'

function Tabs() {
   const [Tabs,setTabs]= useState(["photos","vedios","gifs"])
   const dispatch =useDispatch()
 
   //this will help us to get the value of current active tab for this use the name of the slice you set inside 

   const activeTab =useSelector((state) => state.search.activeTab)

  return (  
    <div className='flex gap-5 p-10'>
        {
            Tabs.map(function (elem ,idx){
                return (
                    <button key={idx}
                     className={`${activeTab === elem ? "bg-green-300" : "bg-amber-400"} ' bg-amber-600 px-5 py-2 rounded uppercase transition cursor-pointer active:scale-95 transition'`}
                    onClick={()=>{
                        dispatch(setActiveTabs(elem))
                    }}
                    >
                        {elem}
                    </button>
                )
            })
        }
    </div>
  )
}

export default Tabs
