import React, { useState } from 'react'
import Note from './Note'

const AllNotes = ({data,setData,show}) => {
  return (
    <>
    <div className='all-notes'>
        <h3>Notes</h3>
        <div className="notes">
            {data.map((elem)=>{
              return(
                <Note id={elem._id} value={elem} data={data} setData={setData} show = {show}/>
              )
            })}
        </div>
    </div>
    </>
  )
} 

export default AllNotes