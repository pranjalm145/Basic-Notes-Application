import React, { useState } from 'react'
import axios from 'axios'
const Editpopup = ({id,value,data,setData,show}) => {
  const [modifiedDesc, setModifiedDesc] = useState('');
  function handleUpdate(e,id){
    e.preventDefault();
    axios.patch(`https://basic-notes-application.onrender.com/api/notes/${id}`,{
      description: modifiedDesc
    })
    .then((res)=>{
      const updated = res.data.updatedNote;
      const newData = data.map((note)=>{
        return updated._id === note._id ? updated : note;
      })
      setData(newData);
      show();
      value(false);
    })
    // const updatedNote = data.map((note)=>{
    //   if(note.id === id){
    //     return({...note,description:modifiedDesc});
    //   }
    //   return note;
    // })
    // setData(updatedNote);
  }
  return (
    <form className='create-popup' onSubmit={(e)=>handleUpdate(e,id)}>
        <h3>Edit Description</h3>
        <input value={modifiedDesc} type="text" placeholder='Update Description' onChange={(e)=>setModifiedDesc(e.target.value)}/>
        <button>Update</button>
        <button type='button' onClick={()=>value(false)}>Close</button>
    </form>
  )
}

export default Editpopup