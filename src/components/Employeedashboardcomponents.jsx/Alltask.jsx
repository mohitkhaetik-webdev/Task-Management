import React, { useContext } from 'react'
import { context } from '../../context/AuthContext'
import { Delete04Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react'

function Alltask() {
  const { userdata, setuserdata, } = useContext(context)
  console.log(userdata);


  function deletethetask(e) {
    console.log(e);
    const updatedemployeelist = userdata.employees
    updatedemployeelist.map((emp) => {
      if (emp.id === e.id) {
        console.log('dbnjfn')
        console.log(emp.tasks.pop())
        console.log(updatedemployeelist)
        emp.taskCount.newTask = emp.taskCount.newTask - 1
      }
    })

    localStorage.setItem('employees', JSON.stringify(updatedemployeelist))
    setuserdata(pre => ({ ...pre, employees: updatedemployeelist }))
    console.log(userdata);
  }

  return (
    <div className=' p-5 bg-[#2b2a2a]'>
      <div className='bg-red-500 p-3 flex  gap-1  justify-between text-lg font-medium rounded-md'>
        <h2 className='w-1/5 justify-center  text-[12px] md:text-lg lg:text-xl hidden md:flex text-nowrap'>Employee Name</h2>
        <h2 className='w-1/5 justify-center  text-[12px]  flex md:hidden'>Emp</h2>
        <h2 className='w-1/5 ml-2 justify-center text-[12px] md:text-lg lg:text-xl hidden md:flex'>New Task</h2>
        <h2 className='w-1/5 ml-2 justify-center text-[12px] flex md:hidden'>New </h2>
        <h2 className='w-1/5 justify-center  text-[12px] md:text-lg lg:text-xl hidden md:flex'>Active Task</h2>
        <h2 className='w-1/5 justify-center text-[12px] flex md:hidden'>Active</h2>
        <h2 className='w-1/5 justify-center  text-[12px] md:text-lg lg:text-xl  hidden md:flex'>Completed</h2>
        <h2 className='w-1/5 justify-center text-[12px] flex md:hidden'>Comp</h2>
        <h2 className='w-1/5 justify-center text-[12px] md:text-lg lg:text-xl hidden md:flex'>Failed</h2>
        <h2 className='w-1/5 justify-center text-[12px] flex md:hidden'>Fail</h2>
      </div>
      <div id='alltask' className='space-y-3  h-40 overflow-auto  mt-3 '>
        {userdata.employees.map((e, id) => (
          <div key={id} className='p-3 flex justify-between text-lg font-medium rounded-md items-center '>
            <h2 className='w-1/5 text-center md:text-lg text-sm'>{e.firstName}</h2>
            <h2 className='w-1/5 ml-2  text-blue-400 flex items-center justify-center'>{e.taskCount.newTask} <button className='  ml-2 rounded text-base  text-red-400 ' onClick={() => deletethetask(e)} ><HugeiconsIcon icon={Delete04Icon} className='w-5 h-5' /></button></h2>
            <h2 className='w-1/5 text-center text-yellow-400'>{e.taskCount.active}</h2>
            <h2 className='w-1/5 text-center text-green-400'>{e.taskCount.completed}</h2>
            <h2 className='w-1/5 text-center text-red-400'>{e.taskCount.failure}</h2>
          </div>
        ))}

      </div>
    </div>
  )
}

export default Alltask
