import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { context } from './context/AuthContext'


// authdata.employees.find((e)=>email==e.email && password==e.password)

function App() {
  const [user, setuser] = useState(null)

  const [LoggedIn, setLoggedIn] = useState(null)
  const { userdata } = useContext(context)
  useEffect(() => {
    const loggedinUser = JSON.parse(localStorage.getItem('loggedInUser'))
    if (loggedinUser) {
      setuser(loggedinUser.role)
      setLoggedIn(loggedinUser.data)
    }



  }, [userdata])

  const handlelogin = (email, password) => {

    if (userdata) {
      const admin = userdata.admin.find((e) => email == e.email && password == e.password)
      if (admin) {
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin', data: admin }))
        setuser('admin')
        setLoggedIn(admin)
        console.log('this is admin')
        return
      }

      const employee = userdata.employees.find((e) => email == e.email && password == e.password)
      if (employee) {
        setuser('employee')
        console.log('this is user')
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }))
        setLoggedIn(employee)
        console.log(employee)

        return
      }


      alert('Invaild credentials')

    }
  }


  return (

    <div >
      {!user ? <Login handlelogin={handlelogin} /> : ""}
      {user === 'admin' ? <AdminDashboard data={LoggedIn} changeuser={setuser} /> : (user == 'employee' && <EmployeeDashboard changeuser={setuser} data={LoggedIn} />)}

      {/* <Login/> */}
      {/* <EmployeeDashboard/> */}
      {/* <AdminDashboard/> */}
    </div>

  )
}

export default App
