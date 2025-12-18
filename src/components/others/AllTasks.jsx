import React from 'react'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider.jsx'

const AllTasks = () => {

const authdata = useContext(AuthContext);

  return (
    <div className='mt-10'>
        <div className='bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-xl rounded-3xl shadow-2xl p-6 md:p-8 border-2 border-gray-700/50 hover:border-blue-500/30 transition-all duration-500'>
            <h2 className='text-2xl md:text-3xl font-bold text-white mb-8 flex items-center gap-3'>
                <span className='text-4xl'>📊</span>
                <span className='bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent'>All Employees Overview</span>
            </h2>
            
            <div className='h-[500px] pr-2 space-y-3 overflow-y-auto scrollbar-thin scrollbar-thumb-purple-600 scrollbar-track-gray-800/50'>
                
                {/* Header Row */}
                <div className='bg-gradient-to-r from-purple-600/40 to-blue-600/40 border-2 border-purple-500/60 px-6 py-5 rounded-2xl flex justify-between items-center sticky top-0 shadow-2xl backdrop-blur-md z-10'> 
                    <h2 className='text-white font-bold text-lg w-1/5'>Employee Name</h2>
                    <div className='flex gap-4 w-4/5 justify-around'>
                        <span className='px-4 py-2 bg-blue-500/30 text-blue-200 rounded-full text-sm font-bold border-2 border-blue-400/50 shadow-lg shadow-blue-500/20'>📝 New Task</span>
                        <span className='px-4 py-2 bg-yellow-500/30 text-yellow-200 rounded-full text-sm font-bold border-2 border-yellow-400/50 shadow-lg shadow-yellow-500/20'>⚡ Active Task</span>
                        <span className='px-4 py-2 bg-green-500/30 text-green-200 rounded-full text-sm font-bold border-2 border-green-400/50 shadow-lg shadow-green-500/20'>✅ Completed</span>
                        <span className='px-4 py-2 bg-red-500/30 text-red-200 rounded-full text-sm font-bold border-2 border-red-400/50 shadow-lg shadow-red-500/20'>❌ Failed</span>
                    </div>
                </div>

            {authdata.employees.map(function(elem, idx) {
                    return (
                        <div key={idx} className='bg-gradient-to-r from-gray-700/20 to-gray-800/20 border border-gray-600/30 px-6 py-4 rounded-xl flex justify-between items-center hover:shadow-2xl hover:shadow-purple-500/10 hover:border-purple-500/30 transition-all duration-300 hover:scale-[1.02] group'> 
                            <h2 className='text-white font-semibold text-lg w-1/5 group-hover:text-purple-300 transition-colors'>{elem.name}</h2>
                            <div className='flex gap-4 w-4/5 justify-around'>
                                <span className='min-w-[60px] text-center px-4 py-2 bg-blue-500/20 text-blue-200 rounded-full text-sm font-bold border border-blue-400/50 hover:bg-blue-500/30 hover:scale-110 transition-all duration-300 shadow-md hover:shadow-blue-500/50'>
                                    {elem.taskSummary.newTask}
                                </span>
                                <span className='min-w-[60px] text-center px-4 py-2 bg-yellow-500/20 text-yellow-200 rounded-full text-sm font-bold border border-yellow-400/50 hover:bg-yellow-500/30 hover:scale-110 transition-all duration-300 shadow-md hover:shadow-yellow-500/50'>
                                    {elem.taskSummary.active}
                                </span>
                                <span className='min-w-[60px] text-center px-4 py-2 bg-green-500/20 text-green-200 rounded-full text-sm font-bold border border-green-400/50 hover:bg-green-500/30 hover:scale-110 transition-all duration-300 shadow-md hover:shadow-green-500/50'>
                                    {elem.taskSummary.completed}
                                </span>
                                <span className='min-w-[60px] text-center px-4 py-2 bg-red-500/20 text-red-200 rounded-full text-sm font-bold border border-red-400/50 hover:bg-red-500/30 hover:scale-110 transition-all duration-300 shadow-md hover:shadow-red-500/50'>
                                    {elem.taskSummary.failed}
                                </span>
                            </div>
                        </div>
                    )
                })}
                
            </div>
        </div>
    </div>
  )
}

export default AllTasks
