import React from 'react'

const CompleteTask = ({task}) => {
  return (
    <div className='flex-shrink-0 w-[320px] bg-gradient-to-br from-green-500/20 to-green-600/20 backdrop-blur-sm border border-green-500/30 rounded-xl hover:shadow-lg hover:shadow-green-500/30 transition-all duration-300 hover:scale-[1.02]'>
        <div className='flex justify-between items-center px-5 py-4 border-b border-green-500/20'>
            <span className='bg-green-500/30 text-green-200 text-xs font-bold px-3 py-1.5 rounded-full border border-green-400/50'>
                ✅ COMPLETED
            </span>
            <h4 className='text-xs text-gray-300'>{task.date}</h4>
        </div>
        <div className='p-5'>
            <h2 className='text-xl font-bold text-white mb-3'>{task.title}</h2>
            <p className='text-sm text-gray-300 leading-relaxed mb-2'>{task.description}</p>
            <div className='flex gap-2 mt-3'>
                <span className='text-xs px-2 py-1 bg-green-500/20 text-green-300 rounded border border-green-500/30'>{task.category}</span>
                <span className='text-xs px-2 py-1 bg-purple-500/20 text-purple-300 rounded border border-purple-500/30'>{task.priority}</span>
            </div>
        </div>
        <div className='px-5 pb-5'>
            <button disabled className='w-full py-2.5 bg-green-500/20 text-green-300 rounded-lg font-semibold border border-green-500/30 cursor-not-allowed opacity-75'>
                ✓ Task Completed
            </button>
        </div>
    </div>
  )
}

export default CompleteTask
