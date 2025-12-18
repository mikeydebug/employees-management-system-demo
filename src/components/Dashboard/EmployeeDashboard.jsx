import React from 'react'
import Header from '../others/Header.jsx'
import TaskListNumbers from '../others/TaskListNumbers.jsx'
import TaskList from '../TaskList/TaskList.jsx'

const EmployeeDashboard = ({data, changeUser}) => {
  return (
<div className='p-4 md:p-10 bg-gradient-to-br from-gray-900 via-blue-950 to-black min-h-screen w-full relative overflow-hidden'>
        {/* Animated Background Elements */}
        <div className='absolute inset-0 overflow-hidden pointer-events-none'>
            <div className='absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse'></div>
            <div className='absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000'></div>
            <div className='absolute top-1/3 left-1/3 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-500'></div>
        </div>
        
        {/* Content */}
        <div className='relative z-10 max-w-7xl mx-auto'>
            <Header data={data} changeUser={changeUser}/>
            <TaskListNumbers data={data}/>
            <TaskList data={data} />
        </div>
    </div>
  )
}

export default EmployeeDashboard
