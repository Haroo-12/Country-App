import React from 'react'
import { useParams } from 'react-router-dom'
import { useEffect, useState, useTransition } from "react";
import { getCountryIndData } from '../Api/CallingApi';
import { Link } from 'react-router-dom';
const CountryDetails = () => {
  let val = useParams()
let cleanId = val.id.replace(/^:/, "");
// console.log(cleanId)
// let res = await getCountryIndData(cleanId);

  const [country, setCountry] = useState([]);
console.log(country)
// console.log(country.capital)

    const [isPending, startTransition] = useTransition(); 
useEffect(() => {
  if (!cleanId) return;

  startTransition(async () => {
    let res = await getCountryIndData(cleanId);
    setCountry(res.data);
    

  });
}, [val.id]);
if(isPending){return <h1>Loading....</h1>}

  return (
    <div>
      {country.map(function(elem,index){
        const currencyObj = Object.values(elem.currencies)[0].name 
        const currencyObjtwo = Object.values(elem.currencies)[0].symbol 
        const languages = Object.values(elem.languages)
        const nativeName = Object.values(elem.name.nativeName)
        console.log(elem.flags.png)
        const Tld = Object.values(elem.tld)[0].split("").slice(1,3).join("")
        return <div key={index} className='w-[100%]' >
          <div className="flex-col justify-center items-center sm:flex-row     lg:flex lg:justify-center lg:flex-wrap" style={{
  background: "linear-gradient(135deg, #0f0f0f, #1a1a1a, #111827)"
}}>
               <div className=" w-[100%] sm:w-[100%]  lg:w-[45%]  flex  items-center">
                <div className="w-[400px] h-[270px] bg-amber-300">
                  <img src={elem.flags.png} alt="" className='w-[100%] h-[100%]' />
                </div>
               </div>
               <div className="w-[50%] flex justify-center  flex-col">
                <p className='p-4 font-bold'>Capital : <span>{elem.capital}</span></p>
                <p className='p-4 font-bold'>region : <span>{elem.region}</span></p>
                <p className='p-4 font-bold'>population : <span>{elem.population}</span></p>
                <p className='p-4 font-bold'>subregion : <span>{elem.subregion}</span></p>
                <p className='p-4 font-bold'>Currencies : <span>{currencyObjtwo} {currencyObj}</span></p>
                <p className='p-4 font-bold'>Native Name : <span>{nativeName[0].official}, {nativeName[0].common}</span></p>
                <p className='p-4 font-bold'>Languages : <span>{languages[0]}</span> , <span>{languages[1]}</span></p>
                <p className='p-4 font-bold'>Top Level Dominator : <span>{Tld}</span></p>
                <Link to="/country">
                <button className='px-4 py-2  font-bold border-2 rounded mx-3 self-end'>Go Back</button>
                </Link>
               </div>
          </div>
        </div>
      })}
    </div>
  )
}

export default CountryDetails
 