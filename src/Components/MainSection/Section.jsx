import React from 'react'
import Left from './Left'
import Right from './right'

const Section = () => {
  return (
    <div className=' sm:flex-wrap lg:w-[100%] flex justify-between mt-10 flex-wrap'>
      <Left/>
      <Right/>
    </div>
  )
}

export default Section
