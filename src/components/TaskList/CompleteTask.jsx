import React from 'react'

function CompleteTask({taskdata}) {
  return (
   
         <div className='shrink-0 sm:w-80 w-64 rounded-lg bg-green-400 p-5 space-y-2 flex flex-col'>
                <div className=' flex justify-between  '>
                    <h2 className='bg-red-500 px-2 py-1 rounded-md'>{taskdata.category}</h2>
                    <h2 className='text-lg'>{taskdata.date}</h2>
                </div>
                 <h3 className='text-2xl font-medium mt-3'>{taskdata.title}</h3>
                 <p>{taskdata.description}</p>
                 <div className='gap-3 w-full bg-green-500 text-center mt-auto'>
                    <button className=' p-1 '>Completed</button>
                 </div>
    </div>
  )
}

export default CompleteTask
