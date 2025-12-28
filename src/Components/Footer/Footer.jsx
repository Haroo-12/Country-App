import React from 'react'
import { Link } from 'react-router-dom';
import footerContact from '../../Api/FooterApi.json'
import { IoCallSharp } from "react-icons/io5";
import { MdPlace } from "react-icons/md";
import { TbMailPlus } from "react-icons/tb";
const Footer = () => {
    let footericon = {
        MdPlace:  <MdPlace/>,
        IoCallSharp : <IoCallSharp/>,
        TbMailPlus : <TbMailPlus/>
    }
    
  return (
    <div>
       <footer className="footer-section">
  <div className=' flex justify-center  bg-[#151515] flex-wrap'>
   {footerContact.map(function(currval ,index){
        const {icon,title,details} = currval
        return( 
            <div className=' w-[350px]  flex justify-between items-center m-2 ' key={index}>
            <div className='text-4xl'>
                {footericon[icon]}
            </div>
        <div className=' w-[200px] ' >
        <p className='w-[20%]  '>{title}</p>
        <p className='w-[20%]  m-1'>{details}</p>
        </div>
            </div>


     )
     })}
  </div>

   
          <div className="bg-[#151515] mt-2
 border- flex justify-between border border-gray-950 ">
            <div className="p-4">
              <p>
                Copyright &copy; 2025, All Right Reserved
              {/* <h4>ThapaTechnical</h4> */}
              </p>
            </div>

              <ul className='flex gap-6 p-4'>
                <li>
                  <Link to="/">Home</Link>

                </li>

                <li>
            <Link to="/about">About</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>

                </li>
                <li>
        <Link to="/country">Country</Link>
                </li>
              </ul>
            </div>

    </footer>
    </div>
  )
}

export default Footer
