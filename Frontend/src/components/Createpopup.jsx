import React, { useState } from 'react'
import axios from 'axios'
const Createpopup = ({setOpencreatepopup,data,setData}) => {
  const [titl, setTitl] = useState('');
  const [desc, setDesc] = useState('');
    const [close, setClose] = useState(false);
    function handleCreate(e){
      e.preventDefault();
      const {title,description} = e.target.elements;
      axios.post("https://basic-notes-application.onrender.com/api/notes",{
        title: title.value,
        description: description.value
      })
      .then((res)=>{
        setData([...data,res.data.note]);
      })
      // const newNote = {
      //   id: Date.now(),
      //   title: title.value,
      //   description: description.value
      // };
      // setData([...data,newNote]);
      setOpencreatepopup(false);
    }
  return (
    <form className='create-popup' onSubmit={(e)=>handleCreate(e)}>
        <h3>Create Note</h3>
        <input name='title' type="text" value={titl} placeholder='Enter Title' onChange={(e)=>setTitl(e.target.value)} />
        <input name='description' type="text" value={desc} placeholder='Enter Description' onChange={(e)=>setDesc(e.target.value)}/>
        <button>Create</button>
        <button type='button' onClick={()=>{setOpencreatepopup
(false);}}>Close</button>
    </form>
  )
}

export default Createpopup