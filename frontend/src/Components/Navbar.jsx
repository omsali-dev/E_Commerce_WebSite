import React, { useContext, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faMagnifyingGlass, faUser, faMoon, faSun, faAngleLeft, faAngleRight } from '@fortawesome/free-solid-svg-icons';
import { Link, NavLink } from 'react-router-dom'
import img from '../assets/outfique.jpg'
import { faCartPlus } from '@fortawesome/free-solid-svg-icons/faCartPlus';
import { ShopContext } from '../Context/ShopContext';

const Navbar = ({ darkMode, setDarkMode }) => {
    const [visible, setvisible] = useState(false);
    const {setshowSearch,getcartcount,navigate,token,settoken,setcartitem}=useContext(ShopContext);

    const logout=()=>{
        localStorage.removeItem('token');
        settoken('')
        setcartitem({})
        navigate('/login')
    }

    return (
        <div className='flex justify-between items-center py-3 font-medium'>

            {/* Logo */}
           <Link to={"/"}> <img src={img} alt="" className='' style={{ borderRadius: "50%", height: "80px", width: "80px" }} /></Link>

            {/* Nav Links */}
            <div className='gap-6 underline-offset-4 hidden sm:flex'
                style={{  textTransform: "uppercase", fontSize: "1.05rem" }}>
                <NavLink to={"/"} style={({ isActive }) => ({ color: isActive ? 'red' : 'inherit' })} className="hover:opacity-100 opacity-75 flex flex-col items-center gap-1">Home</NavLink>
                <NavLink to={"/collection"} style={({ isActive }) => ({ color: isActive ? 'red' : 'inherit' })} className="hover:opacity-100 opacity-75 flex flex-col items-center gap-1">Collection</NavLink>
                <NavLink to={"/about"} style={({ isActive }) => ({ color: isActive ? 'red' : 'inherit' })} className="hover:opacity-100 opacity-75 flex flex-col items-center gap-1">About</NavLink>
                <NavLink to={"/contact"} style={({ isActive }) => ({ color: isActive ? 'red' : 'inherit' })} className="hover:opacity-100 opacity-75 flex flex-col items-center gap-1">Contact</NavLink>
            </div>

            {/* Right Side Icons */}
            <div className='flex gap-4 mt-2 items-center'>
                {/* Search */}
                <FontAwesomeIcon icon={faMagnifyingGlass} style={{ fontSize: "1.3rem", cursor: "pointer" }} className=' hover:opacity-100 opacity-65' onClick={()=>setshowSearch(true)}/>

                {/* User Dropdown */}
                <div className='group relative'>
                {/* <Link to="/login"> */}
                <FontAwesomeIcon onClick={()=> token ? null:navigate('/login')} icon={faUser} style={{ fontSize: "1.3rem", cursor: "pointer" }} className='hover:opacity-100 opacity-65' />
                {/* </Link> */}
                {/* DROP DOWN MENU */}
                    {
                        token && <div className="group-hover:block hidden absolute right-0 pt-4">
                        <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 dark:bg-gray-800 text-gray-600 dark:text-gray-200 rounded shadow-lg">
                            <p className="cursor-pointer hover:text-black dark:hover:text-white">My Profile</p>
                            <p onClick={()=>navigate("/order")} className="cursor-pointer hover:text-black dark:hover:text-white">Orders</p>
                            <p onClick={logout} className="cursor-pointer hover:text-black dark:hover:text-white">Logout</p>
                        </div>
                    </div>
                    }
                </div>

                {/* Cart */}
                <Link to={"/cart"} className='relative'>
                    <FontAwesomeIcon icon={faCartPlus} style={{ fontSize: "1.3rem" }} className=' hover:opacity-100 opacity-65 relative' />
                    <p className='absolute right-[-3px] bottom-[-1px] w-4 text-center leading-4'
                        style={{ borderRadius: "50%", height: "15px", fontSize: ".65rem", backgroundColor: "black", color: "white" }}>{getcartcount()}</p>
                </Link>

                {/* Dark Mode Toggle */}
                <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="p-2 border hover:bg-gray-200 dark:hover:bg-gray-700 transition rounded-full"
                >
                    <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
                </button>
            </div>

            {/* Mobile Menu */}
            <FontAwesomeIcon
                icon={faBars}
                style={{ fontSize: "1.3rem" }}
                className=' hover:opacity-100 opacity-65 relative cursor-pointer sm:hidden'
                onClick={() => setvisible(true)}
            />

            <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white dark:bg-gray-900 text-black dark:text-white transition-all duration-300 ease-in-out ${visible ? 'w-full' : 'w-0'}`}>
                <div className='flex flex-col'>
                    <div onClick={() => setvisible(false)} className='flex items-center gap-4 p-3 cursor-pointer'>
                        <FontAwesomeIcon icon={faAngleRight} className='h-4 rotate-180 ' />
                        <p>Back</p>
                    </div>
                    <NavLink onClick={() => setvisible(false)} className="py-2 pl-6 border" to="/" style={({isActive})=>({color:isActive?'red':'white',backgroundColor:isActive?'':'#111827'})}>HOME</NavLink>
                    <NavLink onClick={() => setvisible(false)} className="py-2 pl-6 border" to="/collection" style={({isActive})=>({color:isActive?'red':'white',backgroundColor:isActive?'':'#111827'})}>COLLECTION</NavLink>
                    <NavLink onClick={() => setvisible(false)} className="py-2 pl-6 border" to="/about" style={({isActive})=>({color:isActive?'red':'white',backgroundColor:isActive?'':'#111827'})}>ABOUT</NavLink>
                    <NavLink onClick={() => setvisible(false)} className="py-2 pl-6 border" to="/contact" style={({isActive})=>({color:isActive?'red':'white',backgroundColor:isActive?'':'#111827'})}>CONTACT</NavLink>
                </div>
            </div>
        </div>
    )
}

export default Navbar
