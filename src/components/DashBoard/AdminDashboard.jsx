import React from 'react'
import Header from '../../others/Header'
import CreateTask from '../../others/CreateTask'
import Task from '../../others/Task'

const AdminDashboard = (props) => {
  return (
    <div className='w-full h-full p-10 bg-black'>
       <Header changeUser={props.changeUser}  /> 
       <CreateTask /> 
       <Task /> 
    </div>
  )
}

export default AdminDashboard
