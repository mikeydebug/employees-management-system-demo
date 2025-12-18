import React from 'react'
import Header from '../others/Header'
import CreateTask from '../others/CreatTask'
import AllTasks from '../others/AllTasks'

const AdminDashboard = ({changeUser}) => {
    return (
    <div className='min-h-screen w-full p-4 md:p-10 bg-gradient-to-br from-gray-900 via-purple-950 to-black relative overflow-hidden'>
        {/* Animated Background Elements */}
        <div className='absolute inset-0 overflow-hidden pointer-events-none'>
            <div className='absolute top-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse'></div>
            <div className='absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000'></div>
            <div className='absolute top-1/2 left-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-500'></div>
        </div>
        
        {/* Content */}
        <div className='relative z-10 max-w-7xl mx-auto'>
            <Header changeUser={changeUser} data={{name: 'Admin'}} />  
            <CreateTask />
            <AllTasks />
        </div>
    </div>
    )
}

export default AdminDashboard
