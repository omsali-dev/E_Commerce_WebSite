import React from 'react'
import { assets } from '../assets/assets'
import img from '../assets/outfique.jpg'

const Footer = () => {
    return (
        <div>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-24 text-sm'>
                <div>
                    <img src={img} className='mb-5 w-20 bg-white rounded-full' alt="" />
                    {/* <img src={assets.logo} className='mb-5 w-32 bg-white' alt="" /> */}
                    <p className='w-full md:w-2/3 text-gray-400'>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Incidunt rem eius distinctio ratione impedit voluptatum dicta doloremque itaque consectetur. Laudantium nihil adipisci necessitatibus nulla praesentium officia corrupti ea quo vel?
                    </p>
                </div>

                <div>
                    <p className='text-xl font-medium mb-5'>COMPANY</p>
                    <ul className='flex flex-col gap-1 text-gray-400'>
                        <li >HOME</li>
                        <li>ABOUT US</li>
                        <li>DELIVERY</li>
                        <li>PRIVACY POLICY</li>
                    </ul>
                </div>

                <div>
                    <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-1 text-gray-400'>
                        <li>+91-987-584-9622</li>
                        <li>john@gmail.com</li>
                    </ul>
                </div>
            </div>

            <div>
                <hr />
                <p className='py-5 text-sm text-center'>Copyright 2025@ OutFique.com - All Right Reserved.</p>
            </div>

        </div>
    )
}

export default Footer