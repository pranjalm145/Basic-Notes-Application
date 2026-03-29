import React, { useState } from 'react'
import Editpopup from './Editpopup'
import axios from 'axios'

const Note = ({id,value,data,setData,show}) => {
  const [editpopup, setEditpopup] = useState(false);
  function handleDelete(id){
    axios.delete(`https://basic-notes-application.onrender.com/api/notes/${id}`)
    .then((res)=>{
      const updatedData = data.filter((note)=>{
        return res.data.deletedNote._id !== note._id;
      })
      setData(updatedData);
    })
    // const updatedNotes = data.filter((note)=>note.id !== id);
    // setData(updatedNotes);
  }
  return (
    <>
    <div className='note'>
        <h2>{value.title}</h2>
        <p>{value.description}</p>
        <div className='note-btns'>
          <button onClick={()=>setEditpopup(true)}>Edit</button>
          <button onClick={()=>handleDelete(id)}>Delete</button>
        </div>
    </div>
    {editpopup && <Editpopup value={setEditpopup} id={id} data={data} setData={setData} show={show}/>}
    </>
  )
}

export default Note