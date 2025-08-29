import React from 'react'
import { assets } from '../assets/assets_frontend/assets'
import { Link } from 'react-router'

const Footer = () => {
  return (
    <div className='md:mx-10'>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
            {/* ------------------- Left ------------------- */}
            <div>
                <img className='mb-5 w-30' src={assets.nutrimeet_logo} alt="logo" />
                <p className='w-full md:w-2/3 text-gray-600 leading-6'>NutriMeet helps you connect with professional dietitians, book appointments easily, and take charge of your health journey with confidence.</p>
            </div>

            {/* ------------------- Center ------------------- */}
            <div>
                <p className='text-xl font-medium mb-5'>Company</p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li><Link onClick={()=>scrollTo(0,0)} to={'/'}>Home</Link></li>
                    <li><Link onClick={()=>scrollTo(0,0)} to={'/about'}>About Us</Link></li>
                    <li><Link onClick={()=>scrollTo(0,0)} to={'/contact'}>Contact Us</Link></li>
                    <li>Privacy Policy</li>
                </ul>
            </div>

            {/* ------------------- Right ------------------- */}
            <div>
                <p className='text-xl font-medium mb-5'>Get In Touch</p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li>+92-123456789</li>
                    <li>ibrahimhussain.dev@gmail.com</li>
                </ul>
            </div>
        </div>
        {/* ----------------- Copyright ----------------------- */}
        <div>
            <hr className='text-gray-400' />
            <p className='py-5 text-sm text-center'>Copyright 2025@ Nutrimeet - All Right Reserved.</p>
        </div>
    </div>
  )
}

export default Footer