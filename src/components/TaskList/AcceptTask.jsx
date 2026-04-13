import React from 'react'

function AcceptTask({ taskdata,onupdate ,updatetaskcount}) {
    function changetofailed(){
    onupdate({...taskdata,active:false,failure: true,})
       updatetaskcount('failure')
    console.log(taskdata);
  }
    function changetocomplete(){
      updatetaskcount('completed')
    onupdate({...taskdata,active:false,completed:true})
    console.log(taskdata);
  }
  return (
    
    <div className='shrink-0 sm:w-80 w-64 rounded-lg bg-pink-400 p-5 space-y-2 flex flex-col'>
      <div className=' flex justify-between  '>
        <h2 className='bg-red-500 px-2 py-1 rounded-md'>{taskdata.category}</h2>
        <h2 className='text-lg'>{taskdata.date}</h2>
      </div>
      <h3 className='text-2xl font-medium mt-3'>{taskdata.title}</h3>
      <p>{taskdata.description}</p>
      <div className='flex gap-3 mt-auto '>
        <button className='bg-green-400 p-1'onClick={changetocomplete}>Mark as Completed</button>
        <button className='bg-red-400 p-1' onClick={changetofailed}>Mark as Failed</button>
      </div>
    </div>
  )
}

export default AcceptTask
