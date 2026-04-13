import React, { useContext, useState } from 'react'
import { context } from '../../context/AuthContext'

function Createtask() {
  const { userdata, updateemployeedata, setuserdata } = useContext(context)
  const [formdata, setformdata] = useState({
    title: "",
    description: '',
    date: '',
    assign: "",
    category: '',
    active: false,
    newTask: true,
    completed: false,
    failure: false,
  })

  function handleChange(e) {
    setformdata({
      ...formdata,
      [e.target.name]: e.target.value
    })
  }

  function sumbithandler(e) {
    e.preventDefault()
    console.log(formdata)
    const data = userdata.employees
    data.forEach((e) => {
      if (formdata.assign === e.firstName) {
        console.log(e.tasks.push(formdata))
        console.log(e)
        console.log(data)
        e.taskCount.newTask = e.taskCount.newTask + 1;
      }
    })
    localStorage.setItem('employees', JSON.stringify(data))
    // window.location.reload() it slow down the website so
    updateemployeedata(data)



    setformdata({
      title: "",
      description: '',
      date: '',
      assign: "",
      category: '',
      active: false,
      newTask: true,
      completed: false,
      failure: false,
    })


  }
  // useEffect(()=>{
  //    const data= JSON.parse(localStorage.getItem('employees'))
  //   data.forEach((e)=>{
  //   if(formdata.assign===e.firstName){
  //     console.log(e.tasks.push(task))
  //     console.log(e)
  //     console.log(data)
  //   }
  // })

  // },[task])

  return (
    <>
      <form className=' space-y-1 flex flex-col' onSubmit={(e) => sumbithandler(e)
      }>
        <h3>Task Title</h3>
        <input
          value={formdata.title}
          onChange={handleChange}
          name='title'
          className='bg-gray-400 placeholder:text-black px-2 py-1 text-black outline-none rounded ' type="text" placeholder='Enter your task here!' />

        <h3 className='mt-3'>Description</h3>
        <textarea
          value={formdata.description}
          onChange={handleChange}
          name='description'
          className='bg-gray-400 placeholder:text-black outline-none px-2 py-1 rounded ' cols="30" rows="10" id=""></textarea>

        <h3 className='mt-3'>Date</h3>
        <input
          value={formdata.date}
          onChange={handleChange}
          name='date'
          className='bg-gray-400  text-black px-2 py-1 outline-none rounded' type="date" />


        <h3 className='mt-3'>Assign to</h3>
        <input
          value={formdata.assign}
          onChange={handleChange}
          name='assign'
          className='bg-gray-400 placeholder:text-black px-2 py-1 rounded text-black outline-none' type="text" placeholder='Employee name' />

        <h3 className='mt-3'>Category</h3>
        <input
          value={formdata.category}
          onChange={handleChange}
          name='category'
          className='bg-gray-400 placeholder:text-black px-2 py-1 text-black outline-none rounded' type="text" placeholder='Type your category' />
        <button className='mt-6 flex justify-start'><span className='bg-green-800 px-2 py-1' >Create task</span></button>
      </form>
    </>
  )
}

export default Createtask
