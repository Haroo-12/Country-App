import React from 'react'
import { Link } from 'react-router-dom'

const Card = (props) => {
    // console.log(props.name)
    // console.log(props.flags)
  return (
    <div className='flex '>
      <div className="w-[300px]  border-2 m-2 text-white rounded">
        <div className="w-[100%] h-[200px]  b p-2">
            <img src={props.flags} alt="" className='w-[100%] h-[100%] object-cover' />
        </div>
     <p className='p-3 text-2xl'>
  Name :
  <span>
    {props.name.length > 10
      ? props.name.slice(0, 10) + "..."
      : props.name}
  </span>
</p>
        <p className='p-3'>Population : <span>{props.population}</span></p>
        <p className='p-3'>Region : <span>{props.region}</span></p>
        <p className='p-3'>Capital : <span>{props.capital}</span></p>
      <Link to={`/country/${props.name}`}><button className='m-2 px-5 py-2 rounded border-1'>readmore</button></Link> 
      </div>
    </div>
  )
}

export default Card
