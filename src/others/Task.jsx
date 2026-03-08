import React, { useContext } from 'react'
import {AuthContext } from '../context/AuthContext'
const AllTask = () => {

   const { userData,setUserData } =  useContext(AuthContext)

   
  return (
    <div className="bg-gray-900 p-6 rounded-2xl shadow-xl mt-6 w-full max-w-5xl mx-auto">
  {/* Table Header */}
  <div className="grid grid-cols-5 bg-emerald-600/80 text-white rounded-xl font-semibold py-2 px-4 mb-3 text-center">
    <h2>Employee Name</h2>
    <h3>New Task</h3>
    <h5>Active Task</h5>
    <h5>Completed</h5>
    <h5>Failed</h5>
  </div>

  {/* Table Rows */}
  <div className="flex flex-col gap-2">
    {userData.map((elem, idx) => (
      <div
        key={idx}
        className="grid grid-cols-5 items-center text-center py-2 px-4 bg-gray-800 rounded-xl border border-emerald-500 hover:bg-gray-700 transition"
      >
        <h2 className="text-white font-medium">{elem.firstName}</h2>
        <h3 className="text-blue-400 font-medium">{elem.taskCounts.newTask}</h3>
        <h5 className="text-yellow-400 font-medium">{elem.taskCounts.active}</h5>
        <h5 className="text-green-400 font-medium">{elem.taskCounts.completed}</h5>
        <h5 className="text-red-500 font-medium">{elem.taskCounts.failed}</h5>
      </div>
    ))}
  </div>
</div>
  )
}

export default AllTask