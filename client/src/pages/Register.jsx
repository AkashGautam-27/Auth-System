import React, { useContext, useState } from 'react'
import profileImage from '../assets/profileImage.png'
import { dataContext } from '../context/UserContext';



function Register() {


  let {serverUrl} = useContext(dataContext);
  let [firstName,setFirstName] = useState(null);
  let [lastName,setLastName] = useState(null);
  let [userName,setUserName] = useState(null);
  let [password,setPassword] = useState(null);
  let [email,setEmail] = useState(null);

  return (
    <div className='w-full h-screen bg-black  flex justify-center items-center'>
      <div className='w-[90%] max-w-100 h-125 bg-[#384446] rounded flex flex-col justify-center items-center gap-5'>
        <h1 className='text-white text-2xl font-semibold'>Sign Up</h1>
        <form action="" className='w-full flex flex-col items-center gap-5'>
          <div className='w-26 h-25 rounded-full bg-amber-50 overflow-hidden relative border-2 border-amber-50'>
            <img src={profileImage} alt="" className='w-full h-full'/>
            <div className='w-full h-full absolute bg-black top-0 opacity-0 hover:opacity-50 cursor-pointer flex justify-center items-center text-white text-6xl font-semibold'>+</div>
          </div>
          <div className='w-[80%] h-[50px] flex gap-2.5'>
            <input type="text" placeholder='first name' className='w-1/2 h-[50px] bg-amber-50 outline-none border-none rounded-lg px-2.5 py-1.25' value={firstName} onChange={(e)=>setFirstName(e.target.value)}/>
            <input type="text" placeholder='last name' className='w-1/2 h-[50px] bg-amber-50 outline-none border-none rounded-lg px-2.5 py-1.25'  value={lastNameName} onChange={(e)=>setLastName(e.target.value)}/>
            </div>
            <input type="text" placeholder='enter user name' className='w-[80%]  h-[50px] bg-amber-50 outline-none border-none rounded-lg px-2.5 py-1.25'  value={userNameName} onChange={(e)=>setUserName(e.target.value)}/>
            <input type="email" placeholder='enter your email' className='w-[80%]  h-[50px] bg-amber-50 outline-none border-none rounded-lg px-2.5 py-1.25'  value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <input type="password" placeholder='enter password' className='w-[80%] h-[50px] bg-amber-50 outline-none border-none rounded-lg px-2.5 py-1.25'  value={password} onChange={(e)=>setPassword(e.target.value)}/>
          <button className='bg-[#59787d] text-black  px-[10px] py-[5px] rounded-lg w-1/2 h-[40px]'>Sign Up</button>
        </form>

      </div>
    </div>
  )
}

export default Register
