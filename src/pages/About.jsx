import React from 'react'
import { assets } from '../assets/assets_frontend/assets'

const About = () => {
  return (
    <div>
      <div className='text-center pt-10 text-gray-500'>
        <h2 className='text-2xl'>ABOUT <span className='text-gray-700 font-medium'>US</span></h2>
        <p className='text-gray-400 text-xs'>Connecting You with the Right Nutrition, Anytime.</p>
      </div>

      <div className='flex flex-col md:flex-row my-10 gap-12'>
        <img className='w-full md:max-w-[360px] rounded-xl' src={assets.about_image} alt="about image" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
          <p>At <span className='text-gray-800 font-medium'>NutriMeet</span>, we believe that good health starts with the right guidance. Our platform connects patients with professional dietitians, making it easier than ever to get personalized nutrition advice.</p>
          <p>We provide a simple and user-friendly appointment management system where patients can book, reschedule, or manage consultations without hassle, ensuring a smooth experience for everyone.</p>
          <b className='text-gray-800'>Our Vision</b>
          <p>Our vision is to bridge the gap between patients and dietitians by creating a reliable, digital space for better communication, healthier choices, and lasting wellness.</p>
        </div>
      </div>

      <div className='text-xl my-4'>
        <h3>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span></h3>
      </div>

      <div className='flex flex-col md:flex-row mb-20'>
        <div className='flex flex-col gap-5 border border-gray-700 px-10 md:px-16 py-8 sm:py-16 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <h3 className='font-medium'>Easy Appointment Management:</h3>
          <p>Book, reschedule, and manage dietitian consultations without any hassle.</p>
        </div>
        <div className='flex flex-col gap-5 border border-gray-700 px-10 md:px-16 py-8 sm:py-16 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <h3 className='font-medium'>Personalized Nutrition Guidance:</h3>
          <p>Get tailored diet and wellness advice from certified dietitians to achieve your health goals.</p>
        </div>
        <div className='flex flex-col gap-5 border border-gray-700 px-10 md:px-16 py-8 sm:py-16 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <h3 className='font-medium'>Reliable & User-Friendly Platform:</h3>
          <p>Enjoy a secure, smooth, and easy-to-use system designed for both patients and dietitians.</p>
        </div>
      </div>
      
    </div>
  )
}

export default About