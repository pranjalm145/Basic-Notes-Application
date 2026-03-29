import React, { useEffect, useState } from 'react'
import axios from 'axios'
import SideNav from './components/SideNav'
import AllNotes from './components/AllNotes'

const App = () => {
  const [data, setData] = useState([]);
  function fetchAllNotes(){
    axios.get('http://localhost:3000/api/notes')
    .then((res)=>setData(res.data.note))
  }
  useEffect(()=>{
    fetchAllNotes();
  },[])
  return (
    <div className='main'>
      <SideNav data={data} setData = {setData}/>
      <AllNotes data={data} setData={setData} show = {fetchAllNotes}/>
    </div>
  )
}

export default App