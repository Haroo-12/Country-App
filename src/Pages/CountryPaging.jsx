import React from 'react'
import { useEffect, useState, useTransition } from "react";
// import { getcountrydata } from '../Api/CallingApi'
import { getCountryData } from '../Api/CallingApi'
import Card from '../Components/Card/Card';
import SearchFilter from '../Components/SearchFilter/SearchFilter';
// import SearchFilter from '../Components/SearchFilter/SearchFilter';

const CountryPaging = () => {
  // console.log(getCountryData)
  const [countries, setCountries] = useState([]);
  const [search ,setsearch] = useState("")
  const [filter , setfilter] = useState("all")

function searchCountryData(country){
  if(search){
 return country.name.common.toLowerCase().includes(search.toLowerCase())
  } return country
}
function filterRegion(country){
  if(filter === "all"){return country}
  else{
    return country.region === filter
  }
}

 const searching = countries.filter((country)=>searchCountryData(country) && filterRegion(country))
 console.log(searching)
  const [isPending, startTransition] = useTransition(); 
  useEffect(function(){
    startTransition(async function(){
      let res = await getCountryData()
      setCountries(res.data)
    
    })
  },[])
if(isPending){return <h1>Loading....</h1>}
  return (
    
<>
<SearchFilter search={search} setsearch={setsearch} filter={filter} setfilter={setfilter} countries={countries} setCountries={setCountries}/>
   <div className='flex flex-wrap justify-center text-black '>
<div className='w-[100%] bg-amber-400 flex items-center'>
{/* <SearchFilter search={search} setsearch={setsearch}/> */}
</div>
{searching.map(function(elem ,index){
  // console.log()

  return <div key={index}>
<Card  name={elem.name.common} capital={elem.capital[0]} flags={elem.flags.png} region={elem.region} population={elem.population}/>
  </div>
})}

    </div>
  {}
</>
 
  )
  
}

export default CountryPaging
