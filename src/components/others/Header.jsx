import React, { useState } from 'react'

const Header = ({data, changeUser}) => {


  
  return (
    <div className='flex flex-col md:flex-row items-start md:items-end justify-between mb-10 pb-8 border-b-2 border-gray-700/30 backdrop-blur-sm'>
        <div className='mb-4 md:mb-0'>
            <h1 className='text-gray-400 text-base md:text-lg font-medium tracking-wide'>Hello,</h1>
            <h2 className='text-3xl md:text-5xl font-bold mt-2 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent animate-gradient'>
                    {data?.name || 'Admin'} <span className='inline-block animate-wave' style={{WebkitTextFillColor: 'unset', color: '#FCD34D'}}>👋</span>
            </h2>
            <p className='text-gray-500 text-sm mt-2'>Welcome to your dashboard</p>
        </div>
        <button onClick={changeUser} className='group px-8 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-bold shadow-xl hover:shadow-red-500/60 hover:scale-[1.05] active:scale-[0.95] transition-all duration-300 border-2 border-red-500/40 relative overflow-hidden'>
            <span className='relative z-10 flex items-center gap-2'>
                <svg className='w-5 h-5 group-hover:rotate-12 transition-transform' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1' />
                </svg>
                Log Out
            </span>
            <div className='absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity'></div>
        </button>
    </div>
  )
}

export default Header
