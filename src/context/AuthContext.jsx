import { createContext, useEffect, useState } from "react";

export const context = createContext()
import React from 'react'
import { getlocalstorage, setlocalstorage } from "../utils/LocalStorage";

function AuthContext({ children }) {
  const [userdata, setuserdata] = useState(null)
  function updateemployeedata(data) {
    setuserdata(pre => ({ ...pre, employees: data }))
  }

  console.log(userdata)
  useEffect(() => {
    const data = getlocalstorage()
    setuserdata(data)
  }, [])

  let data = { userdata, setuserdata, updateemployeedata }

  return (
    <context.Provider value={data}>
      {children}
    </context.Provider>
  )
}

export default AuthContext
