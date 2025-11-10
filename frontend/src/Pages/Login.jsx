import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../Context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

import { useLocation } from 'react-router-dom';

const Login = () => {

  const [currenctstate,setcurrentset]=useState('Login');
  const {token ,settoken,navigate,backendUrl}=useContext(ShopContext)
  const [name,setname]=useState('')
  const [password,setpassword]=useState('')
  const [email,setemail]=useState('')


  const location = useLocation();
const redirectPath = new URLSearchParams(location.search).get('next') || '/';

useEffect(() => {
  if (token) {
    navigate(redirectPath);
  }
}, [token])


  const onsubmithandle = async (e)=>{
      e.preventDefault();
      try {
        if (currenctstate==='Sign Up') {
          
            const response=await axios.post(backendUrl + '/api/user/register',{name,email,password})
            // console.log(response.data.message);
             if(response.data.success){
              toast.success(response.data.message)
              settoken(response.data.token);
              localStorage.setItem('token',response.data.token)
            }else{
              toast.error(response.data.message);
            }
        }else{
            const response = await axios.post(backendUrl + '/api/user/login',{email,password})
            // console.log(response.data)
            if(response.data.success){
              toast.success(response.data.message);
              settoken(response.data.token);
              localStorage.setItem('token',response.data.token)
            }else{
              toast.error(response.data.message);
            }
        }
      } catch (error) {
        console.log(error);
        toast.error(error.response.data.message)
      }
  }

  useEffect(()=>{
    if(token){
      navigate('/')
    }
  },[token])

  return (
    <form onSubmit={onsubmithandle} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4'>
      <div className='inline-flex items-center gap-2 mb-2 mt-10'>
        <p className='prata-regular text-3xl'>{currenctstate}</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-400'/>
      </div>
      {currenctstate === 'Login' ? '' : <input onChange={(e)=>setname(e.target.value)} value={name} type="text" className='w-full px-3 py-2 border border-gray-400 text-black' placeholder='Name' required/>}
      <input onChange={(e)=>setemail(e.target.value)} value={email} type="email" className='w-full px-3 py-2 border border-gray-400 text-black ' placeholder='email' required/>
      <input onChange={(e)=>setpassword(e.target.value)} value={password} type="password"  className='w-full px-3 py-2 border border-gray-400  text-black' placeholder='password' required/>
      <div className='w-full flex justify-between text-sm mt-[-8px]'>
        <p className='cursor-pointer'>Forgot Your Password?</p>
        {
          currenctstate=== 'Login'
          ? <p className='cursor-pointer' onClick={()=>setcurrentset('Sign Up')}>Create Account</p>
          : <p className='cursor-pointer' onClick={()=>setcurrentset('Login')}>Login Here</p>
        }
      </div>
      <button className='bg-red-600 text-white font-light px-8 py-2 mt-4 '>{currenctstate=== 'Login' ? 'Sign In' : 'Sign Up'}</button>
    </form>
  )
}

export default Login