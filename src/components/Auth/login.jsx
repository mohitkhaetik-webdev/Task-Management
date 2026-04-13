import React, { useState } from 'react'

function Login({ handlelogin }) {
    const [email, setemail] = useState('')
    const [password, setpassword] = useState('')
    const sumbithandler = (e) => {
        e.preventDefault()
        console.log("email is", email)
        console.log("password is", password)
        setemail('')
        setpassword('')
        handlelogin(email, password)
    }

    return (
        <>
            <div className='flex min-h-screen min-w-screen items-center justify-center '>
                <div className=' border-0 rounded-lg border-4 p-0 sm:p-10 md:p-20 border-amber-600 mx-4'>
                    <form className='flex flex-col space-y-3 ' onSubmit={(e) => sumbithandler(e)}>
                        <input required
                            value={email}
                            onChange={(e) => setemail(e.target.value)}
                            type="email" className='outline-none text-white text-lg border-2 border-amber-600 rounded-full px-4 py-1 placeholder:text-white' placeholder='Enter your email' />
                        <input
                            value={password}
                            onChange={(e) => setpassword(e.target.value)}
                            required type="password" className='outline-none text-white text-lg border-2 border-amber-600 rounded-full px-4 py-1 placeholder:text-white' placeholder='password' />
                        <button className='outline-none mt-3 text-white text-lg bg-emerald-600 rounded-full px-2 py-1 placeholder:text-white'>Login</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Login
