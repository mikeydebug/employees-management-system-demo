import React, { useEffect, useState } from 'react'
import { createContext } from 'react';
import { getLocalStorage, setLocalStorage } from '../utils/localstorage';
export const AuthContext = createContext();

const AuthProvider = ({children}) => {

    const[userdata,setUserdata]=useState(null);


    useEffect(()=>{
        // Only set localStorage if it doesn't exist yet
        if(!localStorage.getItem('employees')){
            setLocalStorage();
        }
        const {employees,admin}=getLocalStorage();
        setUserdata({employees,admin});


    },[])


  return (
    <div>

        <AuthContext.Provider value={userdata}>
            {children}
        </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider
