import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePaging from './Pages/HomePaging'
import AboutPaging from './Pages/AboutPaging'
import ContactPaging from './Pages/ContactPaging'
import CountryPaging from './Pages/CountryPaging'
import Navbor from './Components/Navbor/Navbor'
import Footer from './Components/Footer/Footer'
import CountryDetails from './Pages/CountryDetails'
// import Navbor from '../Components/Navbor/Navbor'

const App = () => {
  return (
    <div>
   <Navbor/>
   <Routes>
    <Route path='/' element={<HomePaging/>}/>
    <Route path='/about' element={<AboutPaging/>}/>
    <Route path='/contact' element={<ContactPaging/>}/>
    <Route path='/country' element={<CountryPaging/>}/>
    <Route path="/country/:id" element={<CountryDetails />} />



   </Routes>
   <Footer/>
    </div>
  )
}

export default App
