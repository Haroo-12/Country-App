import React, { createContext, useState } from 'react'
   export const CreateDataContext = createContext()
const NavContext = (props) => {
  const[nav,setnav] = useState("hidden")
  return (
    <div>
<CreateDataContext.Provider value={[nav,setnav]}>
{props.children}
</CreateDataContext.Provider>
    </div>
  )
}

export default NavContext