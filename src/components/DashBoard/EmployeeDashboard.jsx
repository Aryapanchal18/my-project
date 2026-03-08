import React from 'react'
import Header from '../../others/Header'
import TaskListnum from '../../others/TaskListnum'
import Tasklist from '../../Tasklist/Tasklist'

const EmployeeDashboard = (props) => {
  return (
    <div className='p-15 bg-[#1c1c1c] h-screen'> 
     <Header changeUser={props.changeUser} data={props.data} /> 
     <TaskListnum data={props.data} /> 
     <Tasklist data={props.data}/> 
    </div>
  )
}

export default EmployeeDashboard
