import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Sidebar from './Components/Sidebar'
import Add from './Pages/Add'
import List from './Pages/List'
import Order from './Pages/Order'
import Login from './Components/Login'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const backendUrl = import.meta.env.VITE_BACKEND_URL
export const currency = '$';
function App() {

  const [token, settoken] = useState(localStorage.getItem('token')?localStorage.getItem('token'):'');
  useEffect(()=>{
      localStorage.setItem('token',token)
  },[token])

  return (
    <div className='bg-gray-50 min-h-screen'>
      <ToastContainer/>
      {token === '' ? <Login settoken={settoken}/> : <>
        <Navbar settoken={settoken}/>
        <hr />
        <div className='flex w-full'>
          <Sidebar />
          <div className='w-[70%] mx-auto ml-[max(5vw,25px)] my-8 text-gray-500 text-base'>
            <Routes>
              <Route path='/add' element={<Add token={token} />}></Route>
                <Route path='/list' element={<List token={token} />}></Route>
                <Route path='/orders' element={<Order token={token} />}></Route>
            </Routes>
          </div>
        </div>
      </>}


    </div>
  )
}

export default App
