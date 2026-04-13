import React from 'react'

function TaskNumbers({ taskcount }) {
console.log(taskcount);


  return (
    <div className='grid grid-cols-2 md:grid-cols-4 gap-3 '>
      <div className=' py-16 px-4 rounded-md bg-yellow-400 flex flex-col items-center'>
        <h2 className='text-3xl font-semibold'>{taskcount.newTask}</h2>
        <h3 className='text-2xl font-medium'>NewTask</h3>
      </div>
      <div className=' py-16 px-4 rounded-md bg-red-400 flex flex-col items-center'>
        <h2 className='text-3xl font-semibold'>{taskcount.failure}</h2>
        <h3 className='text-2xl font-medium'>Failed</h3>
      </div>
      <div className=' py-16 px-4 rounded-md bg-green-400 flex flex-col items-center'>
        <h2 className='text-3xl font-semibold'>{taskcount.completed}</h2>
        <h3 className='text-2xl font-medium'>Completed</h3>
      </div>
      <div className=' py-16 px-4 rounded-md bg-emerald-400 flex flex-col items-center '>
        <h2 className='text-3xl font-semibold'>{taskcount.active}</h2>
        <h3 className='text-2xl font-medium'>Active</h3>
      </div>

    </div>
  )
}

export default TaskNumbers
