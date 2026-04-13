import React from 'react'

function Newtask({ taskdata, onupdate, updatetaskcount }) {



  function changetoaccept() {
    if(!taskdata.active){
      updatetaskcount('active')
    }
   
    onupdate({ ...taskdata, active: true, newTask: false,})
    console.log(taskdata);
    
  }

  return(
    <div className='shrink-0 sm:w-80 w-64 rounded-lg bg-yellow-400 p-5 space-y-2 flex flex-col'>
      <div className=' flex justify-between  '>
        <h2 className='bg-red-500 px-2 py-1 rounded-md'>{taskdata.category}</h2>
        <h2 className='text-lg'>{taskdata.date}</h2>
      </div>
      <h3 className='text-2xl font-medium mt-3'>{taskdata.title}</h3>
      <p>{taskdata.description}</p>
      <div className='flex gap-3 mt-auto'>
        <button className='bg-green-400 p-1' onClick={() => changetoaccept()}>Mark as Active</button>
      </div>
    </div>
  )
}

export default Newtask

