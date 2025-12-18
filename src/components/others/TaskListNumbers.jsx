import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
    <div className='grid grid-cols-2 lg:grid-cols-4 mt-10 gap-4 md:gap-6'>
        {/* New Tasks */}
        <div className='group bg-gradient-to-br from-blue-500/30 to-blue-600/30 backdrop-blur-md border-2 border-blue-500/40 rounded-2xl p-6 hover:shadow-2xl hover:shadow-blue-500/40 transition-all duration-500 hover:scale-[1.05] cursor-pointer relative overflow-hidden'>
            <div className='absolute inset-0 bg-gradient-to-br from-blue-400/0 to-blue-600/0 group-hover:from-blue-400/10 group-hover:to-blue-600/10 transition-all duration-500'></div>
            <div className='relative flex items-center justify-between'>
                <div>
                    <h1 className='text-5xl font-black text-white mb-2 group-hover:scale-110 transition-transform'>{data.taskSummary.newTask}</h1>
                    <h3 className='text-base font-bold text-blue-200 group-hover:text-blue-100 transition-colors'>New Tasks</h3>
                </div>
                <div className='text-6xl opacity-20 group-hover:opacity-40 group-hover:scale-125 transition-all duration-500'>📋</div>
            </div>
        </div>

        {/* Completed Tasks */}
        <div className='group bg-gradient-to-br from-green-500/30 to-emerald-600/30 backdrop-blur-md border-2 border-green-500/40 rounded-2xl p-6 hover:shadow-2xl hover:shadow-green-500/40 transition-all duration-500 hover:scale-[1.05] cursor-pointer relative overflow-hidden'>
            <div className='absolute inset-0 bg-gradient-to-br from-green-400/0 to-emerald-600/0 group-hover:from-green-400/10 group-hover:to-emerald-600/10 transition-all duration-500'></div>
            <div className='relative flex items-center justify-between'>
                <div>
                    <h1 className='text-5xl font-black text-white mb-2 group-hover:scale-110 transition-transform'>{data.taskSummary.completed}</h1>
                    <h3 className='text-base font-bold text-green-200 group-hover:text-green-100 transition-colors'>Completed</h3>
                </div>
                <div className='text-6xl opacity-20 group-hover:opacity-40 group-hover:scale-125 transition-all duration-500'>✅</div>
            </div>
        </div>

        {/* In Progress */}
        <div className='group bg-gradient-to-br from-yellow-500/30 to-orange-600/30 backdrop-blur-md border-2 border-yellow-500/40 rounded-2xl p-6 hover:shadow-2xl hover:shadow-yellow-500/40 transition-all duration-500 hover:scale-[1.05] cursor-pointer relative overflow-hidden'>
            <div className='absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-orange-600/0 group-hover:from-yellow-400/10 group-hover:to-orange-600/10 transition-all duration-500'></div>
            <div className='relative flex items-center justify-between'>
                <div>
                    <h1 className='text-5xl font-black text-white mb-2 group-hover:scale-110 transition-transform'>{data.taskSummary.active}</h1>
                    <h3 className='text-base font-bold text-yellow-200 group-hover:text-yellow-100 transition-colors'>In Progress</h3>
                </div>
                <div className='text-6xl opacity-20 group-hover:opacity-40 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500'>⏳</div>
            </div>
        </div>

        {/* Failed Tasks */}
        <div className='group bg-gradient-to-br from-red-500/30 to-red-600/30 backdrop-blur-md border-2 border-red-500/40 rounded-2xl p-6 hover:shadow-2xl hover:shadow-red-500/40 transition-all duration-500 hover:scale-[1.05] cursor-pointer relative overflow-hidden'>
            <div className='absolute inset-0 bg-gradient-to-br from-red-400/0 to-red-600/0 group-hover:from-red-400/10 group-hover:to-red-600/10 transition-all duration-500'></div>
            <div className='relative flex items-center justify-between'>
                <div>
                    <h1 className='text-5xl font-black text-white mb-2 group-hover:scale-110 transition-transform'>{data.taskSummary.failed}</h1>
                    <h3 className='text-base font-bold text-red-200 group-hover:text-red-100 transition-colors'>Failed</h3>
                </div>
                <div className='text-6xl opacity-20 group-hover:opacity-40 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500'>❌</div>
            </div>
        </div>
      
    </div>
  )
}

export default TaskListNumbers
