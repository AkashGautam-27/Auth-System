import React from 'react'

const Register = () => {
  return (
    <div className='w-full h-screen bg-black  flex justify-center items-center'>
      <div className='w-[90%] max-w-100 h-125 bg-[#384446] rounded flex flex-col justify-center items-center gap-5'>
        <h1 className='text-white text-2xl font-semibold'>Sign Up</h1>
        <form action="" className='w-full flex flex-col items-center gap-5'>
          <div className='w-[80%] h-[50px] flex gap-2.5'>
            <input type="text" placeholder='first name' className='w-1/2 h-[50px] bg-amber-50 outline-none border-none rounded-lg px-2.5 py-1.25' />
            <input type="text" placeholder='last name' className='w-1/2 h-[50px] bg-amber-50 outline-none border-none rounded-lg px-2.5 py-1.25' />
            </div>
            <input type="text" placeholder='enter user name' className='w-[80%]  h-[50px] bg-amber-50 outline-none border-none rounded-lg px-2.5 py-1.25' />
            <input type="email" placeholder='enter your email' className='w-[80%]  h-[50px] bg-amber-50 outline-none border-none rounded-lg px-2.5 py-1.25' />
            <input type="password" placeholder='enter password' className='w-[80%] h-[50px] bg-amber-50 outline-none border-none rounded-lg px-2.5 py-1.25' />
          
        </form>

      </div>
    </div>
  )
}

export default Register
