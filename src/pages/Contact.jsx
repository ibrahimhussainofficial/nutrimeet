import React from 'react'
import { assets } from '../assets/assets_frontend/assets'

const Contact = () => {
  return (
    <div>
      <div className='text-center pt-10 text-gray-500'>
        <h2 className='text-2xl'>CONTACT <span className='text-gray-700 font-semibold'>US</span></h2>
        <p className='text-gray-400 text-xs'>We’d love to hear from you! Whether you have questions, feedback, or need support, our team is here to help.</p>
      </div>

      <div className='flex flex-col justify-center md:flex-row gap-10 my-10 mb-28'>
        <img className='w-full md:max-w-[360px] rounded-xl' src={assets.contact_image} alt="contact image" />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-lg text-gray-600'>OUR OFFICE</p>
          <p>📍 Address: <span className="text-gray-500">Karachi, Pakistan</span></p>
          <p>📧 Email: <span className="text-gray-500">ibrahimhussain.dev@gmail.com</span></p>
          <p>📞 Phone: <span className="text-gray-500">+92 300 1234567</span></p>
        </div>
      </div>

    </div>
  )
}

export default Contact