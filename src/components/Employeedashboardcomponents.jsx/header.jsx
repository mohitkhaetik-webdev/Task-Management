import React from 'react'


function Header({ data, changeuser }) {

  function logoutuser() {
    localStorage.removeItem('loggedInUser')
    changeuser('')
  }

  return (
    <>
      <div className='flex justify-between items-end gap-2'>
        <h1 className='text-sm  md:text-xl lg:text-2xl font-medium'>Hey,<br />
          <span className='font-bold  text-lg md:text-2xl text-nowrap lg:text-3xl '>{data?.firstName}👋😙</span>
        </h1>
        <button className='bg-red-500 px-3 py-1 md::py-2 md:px-5 rounded-md text-nowrap text-sm lg:text-lg' onClick={logoutuser}>Log Out</button>
      </div>


    </>
  )
}

export default Header
