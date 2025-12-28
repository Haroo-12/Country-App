import React, { createContext, useContext, } from 'react'
import { Link } from 'react-router-dom'
import { FaList } from "react-icons/fa";
import { CreateDataContext } from '../../Context/NavContext';
const Navbor = () => {
  const [nav ,setnav] = useContext(CreateDataContext)
  console.log(nav)

  return (
    
    <div className='flex flex-col sm:flex-col lg:flex-row items-center justify-between mt-4 p-5'>
  
           <button onClick={()=>{setnav(nav === "block" ? "hidden" : "block")}} className='block sm:block lg:text-3xl lg:hidden self-end'>
        <FaList/>
    </button>
      <div className="text-3xl font-bold">
        Country App
      </div>
<nav
  className={`
    ${nav === "block" ? "flex" : "hidden"}
    flex-col
    sm:flex
    sm:flex-col
    lg:flex
    lg:flex-row
    gap-6
  `}
>
  <Link to="/">Home</Link>
  <Link to="/about">About</Link>
  <Link to="/contact">Contact</Link>
  <Link to="/country">Country</Link>
</nav>


   {/* {nav === "hidden" ?(
    
     <nav className='w-[100%] hidden flex flex-col sm:flex-col lg:flex-row gap-6 lg:block   '>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/country">Country</Link>
    </nav>
    
   ):null}
     {nav === "block" ?(
     <nav className='block flex flex-col sm:flex-col lg:flex-row gap-6 lg:block '>
     
    </nav>
    
   ):null} */}

    </div>
  )
}

export default Navbor
