import React from 'react'

const SearchFilter = ({search,setsearch ,filter ,setfilter ,countries,setCountries}) => {
  function handlesearch(e){
   setsearch(e.target.value)
  }
function handlefilter(e){
  setfilter(e.target.value)
}
const sortCountries = (value)=>{
  const sortCountry = [...countries].sort((a, b) => {
      return value === "asc"
        ? a.name.common.localeCompare(b.name.common)
        : b.name.common.localeCompare(a.name.common);
    });
    setCountries(sortCountry);
  
}
  return (
    <>
  <div className='flex justify-between flex-wrap'>
      <div>
      <input className='border-2 m-2 rounded py-2 border-amber-100 w-[300px] text-white p-2' placeholder='Search Country' type="text" value={search} onChange={(e)=>{handlesearch(e)}} />
    </div>
    <div>
        <button className='py-2 px-5 rounded m-2 border-2 ' onClick={() => sortCountries("asc")}>Asc</button>
      </div>

      <div>
        <button className='py-2 px-5 rounded m-2 border-2 ' onClick={() => sortCountries("des")}>Desc</button>
      </div>
    <div>
         <select
          className="select-section text-black bg-white py-2 m-2" value={filter} onChange={(e)=>{handlefilter(e)}} >
          <option value="all">All</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
    </div>
  </div>
    </>

  )
}

export default SearchFilter
