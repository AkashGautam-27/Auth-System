import React, { createContext } from 'react'


export const dataContext = createContext()
function UserContext({ children }) {
 const serverurl="http://localhost:8000"
    const value={
   serverurl
}

    return (
        <dataContext.Provider value={value}> {children}</dataContext.Provider>

    )
}

export default UserContext
