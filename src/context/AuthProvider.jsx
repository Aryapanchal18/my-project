import React, { useEffect, useState } from "react"
import { AuthContext } from "./AuthContext"
import { getLocalStorage, setLocalStorage } from "../Utils/LocalStroage"

const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState([])

  // 1️⃣ Load ONCE
  useEffect(() => {
    try {
      const storageData = getLocalStorage()

      if (!storageData?.employees) {
        setLocalStorage() // initialize only once
        const freshData = getLocalStorage()
        setUserData(freshData.employees || [])
      } else {
        setUserData(storageData.employees)
      }
    } catch (err) {
      console.error(err)
      setUserData([])
    }
  }, [])

  // 2️⃣ Save EVERY change
  useEffect(() => {
    if (userData.length >= 0) {
      localStorage.setItem(
        "employees",
        JSON.stringify(userData)
      )
    }
  }, [userData])

  return (
    <AuthContext.Provider value={{ userData, setUserData }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
