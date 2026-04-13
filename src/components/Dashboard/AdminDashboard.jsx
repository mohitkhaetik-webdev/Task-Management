import React from 'react'
import Createtask from '../Employeedashboardcomponents.jsx/Createtask'
import Alltask from '../Employeedashboardcomponents.jsx/Alltask'
import Header from '../Employeedashboardcomponents.jsx/header'


function AdminDashboard({data,changeuser}) {
  
  return (
    <div className='min-h-screen p-10 bg-[#1C1C1C] space-y-5'>
      <Header data={data} changeuser={changeuser}/>
      <Createtask/>
      <Alltask/>
    </div>
  )
}

export default AdminDashboard
