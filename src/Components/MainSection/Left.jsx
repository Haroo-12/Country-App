import React from 'react'
import { FaLongArrowAltRight } from "react-icons/fa";

const Left = () => {
  return (
    <div className='w-[100%] sm:w-[100%] lg:w-[40%] px-4 mx-6'>
          
      
          <h1 className="text-4xl w-[100%]  sm:text-4xl lg:text-4xl mt-3 lg:leading-12 font-bold">
            Explore the World, One Country at a Time.
          </h1>
          <p className="text-[20px]  sm:text-[20px] lg:text-[19px] mt-3">
            Discover the history, culture, and beauty of every nation. Sort,
            search, and filter through countries to find the details you need.
          </p>
          <button className="text-xl sm:text-xl lg:flex justify-center items-center bg-white px-4 py-2 font-bold rounded text-black mt-7">
            Start Exploring <FaLongArrowAltRight />
          </button>
        </div>
   
  )
}

export default Left
