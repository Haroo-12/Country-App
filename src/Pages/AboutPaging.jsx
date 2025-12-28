import React from 'react'
import CountryFact from '../Api/CountryData.json'
const AboutPaging = () => {
  return (
    <div>
        <h2 className="text-center text-3xl">
        Here are the Interesting Facts
        <br />
        we’re proud of
      </h2>
     <div className="w-[100%] mt-5 flex justify-center  flex-wrap">
      
     {CountryFact.map(function(elem){
      const {id,countryName,capital,population,interestingFact} = elem
      return          <div className="flex m-3 flex-col border-1 p-4 w-[350px] gap-3 rounded-4xl" key={id} style={{
   background:
        "linear-gradient(135deg, #000000 0%, #0b0f14 50%, #141821 100%)",
      boxShadow: "0 25px 60px rgba(0,0,0,0.8)",
  }} >
                <p className="text-2xl font-bold ">{countryName}</p>
                <p>
                  <span className="">Capital: {capital}</span>
                </p>
                <p>
                  <span className="">Population: {population}</span>
                </p>
                <p>
                  <span className=" text-left ">Interesting Fact: {interestingFact}</span>
                </p>
            </div>
     })}
     </div>
    </div>
  )
}

export default AboutPaging
