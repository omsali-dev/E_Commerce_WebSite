// import { useState, useEffect } from 'react'
// import './App.css'
// import { Routes, Route } from 'react-router-dom'
// import Home from './Pages/Home'
// import Collection from './Pages/Collection'
// import About from './Pages/About'
// import Product from './Pages/Product'
// import Cart from './Pages/Cart'
// import Login from './Pages/Login'
// import PlaceOrder from './Pages/PlaceOrder'
// import Order from './Pages/Order'
// import Contact from './Pages/Contact'
// import Navbar from './Components/Navbar'
// import Footer from './Components/Footer'
// import SearchBar from './Components/SearchBar'
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";


// function App() {
//   const [darkMode, setDarkMode] = useState(false)

//   // Save theme preference in localStorage
//   useEffect(() => {
//     const savedTheme = localStorage.getItem("theme")
//     if (savedTheme) {
//       setDarkMode(savedTheme === "dark")
//     }
//   }, [])

//   useEffect(() => {
//     localStorage.setItem("theme", darkMode ? "dark" : "light")
//   }, [darkMode])

//   return (
//     <div className={`${darkMode ? "dark bg-gray-900 text-white" : "bg-white text-black"} min-h-screen px-4 sm:px-[5vw] lg:px-[9vw] md:px-[7vw]`}>
//       <ToastContainer/>
//       <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
//       <SearchBar/>
//       <Routes>
//         <Route path='/' element={<Home />} />
//         <Route path='/collection' element={<Collection />} />
//         <Route path='/about' element={<About />} />
//         <Route path='/contact' element={<Contact />} />
//         <Route path='/product/:productid' element={<Product />} />
//         <Route path='/cart' element={<Cart />} />
//         <Route path='/login' element={<Login />} />
//         <Route path='/placeorder' element={<PlaceOrder />} />
//         <Route path='/order' element={<Order />} />
//       </Routes>
//       <Footer/>
//     </div>
//   )
// }

// export default App


import { useState, useEffect } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Collection from './Pages/Collection'
import About from './Pages/About'
import Product from './Pages/Product'
import Cart from './Pages/Cart'
import Login from './Pages/Login'
import PlaceOrder from './Pages/PlaceOrder'
import Order from './Pages/Order'
import Contact from './Pages/Contact'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import SearchBar from './Components/SearchBar'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import PrivateRoute from './Components/PrivateRoute'; // 👈 yaha import karna hai

function App() {
  const [darkMode, setDarkMode] = useState(false)

  // Save theme preference in localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme")
    if (savedTheme) {
      setDarkMode(savedTheme === "dark")
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light")
  }, [darkMode])

  return (
    <div className={`${darkMode ? "dark bg-gray-900 text-white" : "bg-white text-black"} min-h-screen px-4 sm:px-[5vw] lg:px-[9vw] md:px-[7vw]`}>
      <ToastContainer />
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <SearchBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/collection' element={<Collection />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/product/:productid' element={<Product />} />

        {/* Protected Routes with PrivateRoute wrapper */}
        <Route path='/cart' element={
          <PrivateRoute>
            <Cart />
          </PrivateRoute>
        } />
        <Route path='/placeorder' element={
          <PrivateRoute>
            <PlaceOrder />
          </PrivateRoute>
        } />
        <Route path='/order' element={
          <PrivateRoute>
            <Order />
          </PrivateRoute>
        } />

        <Route path='/login' element={<Login />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
