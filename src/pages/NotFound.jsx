import React from 'react'
import { Link } from "react-router-dom";
import notFoundLogo from "../assets/not-found.jpg"

const NotFound = () => {
  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100'>
      <div className='text-center'>
        <img src={notFoundLogo} className='h-50 w-50' alt="not found"></img>
        <h1 className='text-4xl font-bold mb-4'>404</h1>
        <p className='text-xl text-gray-600 mb-4'>Oops! Page not found</p>
        <Link to={"/"} className="text-blue-500 hover:text-blue-700 underline" >Return to Home</Link>
      </div>
    </div>
  )
}

export default NotFound
