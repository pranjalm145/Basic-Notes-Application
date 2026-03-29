import React, { useState } from 'react'
import Createpopup from './Createpopup'

const SideNav = ({data,setData}) => {
  const [opencreatepopup, setOpencreatepopup] = useState(false);
  return (
    <>
    <div className='side-nav'>
        <h3>Notes App</h3>
        <button className='create-btn' onClick={()=>setOpencreatepopup(true)}>+</button>
    </div>
    {opencreatepopup && <Createpopup setOpencreatepopup={setOpencreatepopup} data = {data} setData={setData}/>}
    </>
  )
}

export default SideNav