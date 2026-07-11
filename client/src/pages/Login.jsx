import React, { useContext, useState } from 'react'
import { dataContext } from '../context/UserContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
function Login() {

  let navigate = useNavigate();
  let { serverUrl } = useContext(dataContext);
  let [password, setPassword] = useState("");
  let [email, setEmail] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      let data = await axios.post(serverUrl + "/api/login", {
        email, password
      }, { withCredentials: true })
      console.log(data);
    } catch (error) {
      alert(error.response.data.message);
    }
  }


  return (
    <div className='w-full h-screen bg-black  flex justify-center items-center'>
      <div className='w-[90%] max-w-100 h-125 bg-[#384446] rounded flex flex-col justify-center items-center gap-5'>
        <h1 className='text-white text-2xl font-semibold'>Login</h1>
        <form onSubmit={handleLogin} className='w-full flex flex-col items-center gap-5'>
          <input type="email" placeholder='enter your email' className='w-[80%]  h-[50px] bg-amber-50 outline-none border-none rounded-lg px-2.5 py-1.25' value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder='enter password' className='w-[80%] h-[50px] bg-amber-50 outline-none border-none rounded-lg px-2.5 py-1.25' value={password} onChange={(e) => setPassword(e.target.value)} />
          <button className='bg-[#59787d] text-black  px-[10px] py-[5px] rounded-lg w-1/2 h-[40px] transition-all duration-200 hover:scale-105 active:scale-95'>Login</button>
          <p className='text-white cursor-pointer' onClick={() => navigate("/signup")}>Want to create new Account ?  <span className='text-[white] font-bold outline-none' >Register</span></p>
        </form>

      </div>
    </div>
  )
}

export default Login
