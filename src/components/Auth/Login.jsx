import React, { useState } from 'react'

const Login = ({ handleLogin }) => {


    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const Submithandler=(e)=>{

        e.preventDefault();
        handleLogin(email,password);
        setEmail("");
        setPassword("");
    }
  return (
    <div className='flex items-center justify-center min-h-screen w-full bg-gradient-to-br from-gray-900 via-purple-950 to-black relative overflow-hidden'>
        {/* Animated Background Elements */}
        <div className='absolute inset-0 overflow-hidden pointer-events-none'>
            <div className='absolute top-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse'></div>
            <div className='absolute bottom-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000'></div>
            <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-500'></div>
        </div>

        <div className='relative z-10 w-full max-w-md mx-4'>
            {/* Logo/Brand Section */}
            <div className='text-center mb-10'>
                <div className='mb-6 flex justify-center'>
                    <div className='w-20 h-20 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-emerald-500/50 animate-pulse'>
                        <svg className='w-12 h-12 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' />
                        </svg>
                    </div>
                </div>
                <h1 className='text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent animate-gradient'>
                    Welcome Back
                </h1>
                <p className='text-gray-400 text-base font-medium'>Sign in to access your dashboard</p>
            </div>
            
            {/* Login Card */}
            <div className='bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-10 border-2 border-gray-700/50 hover:border-purple-500/30 transition-all duration-500 relative overflow-hidden'>
                {/* Card Glow Effect */}
                <div className='absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-1000'></div>
                
                <div className='relative'>
                    <h2 className='text-3xl font-bold mb-8 text-white text-center flex items-center justify-center gap-3'>
                        <span className='text-4xl'>🔐</span>
                        <span className='bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent'>Login</span>
                    </h2>
                    
                    <form onSubmit={(e)=>{Submithandler(e)}} className='flex flex-col gap-6'>
                        <div className='flex flex-col gap-3'>
                            <label className='text-sm font-bold text-gray-300 flex items-center gap-2'>
                                <span className='text-emerald-400'>📧</span> Email Address
                            </label>
                            <div className='relative group'>
                                <input
                                    value={email}
                                    onChange={(e)=>{
                                        setEmail(e.target.value);
                                    }}
                                    required 
                                    type="email" 
                                    className='w-full px-5 py-4 bg-gray-700/70 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 hover:border-gray-500 transition-all duration-300 font-medium' 
                                    placeholder='your.email@example.com' 
                                />
                                <div className='absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none'></div>
                            </div>
                        </div>
                        
                        <div className='flex flex-col gap-3'>
                            <label className='text-sm font-bold text-gray-300 flex items-center gap-2'>
                                <span className='text-cyan-400'>🔑</span> Password
                            </label>
                            <div className='relative group'>
                                <input
                                    value={password}
                                    onChange={(e)=>{
                                        setPassword(e.target.value);
                                    }}
                                    required 
                                    type="password" 
                                    className='w-full px-5 py-4 bg-gray-700/70 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 hover:border-gray-500 transition-all duration-300 font-medium' 
                                    placeholder='Enter your password' 
                                />
                                <div className='absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none'></div>
                            </div>
                        </div>
                        
                        <button 
                            type="submit" 
                            className='group w-full mt-4 px-8 py-4 bg-gradient-to-r from-emerald-600 via-cyan-600 to-blue-600 text-white font-bold text-lg rounded-xl shadow-2xl hover:shadow-emerald-500/60 hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 relative overflow-hidden'
                        >
                            <span className='relative z-10 flex items-center justify-center gap-3'>
                                <svg className='w-6 h-6 group-hover:translate-x-1 transition-transform' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1' />
                                </svg>
                                Sign In
                            </span>
                            <div className='absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity'></div>
                        </button>
                    </form>
                    
                    <div className='mt-8 pt-6 border-t border-gray-700/50'>
                        <p className='text-center text-sm font-semibold text-gray-400 mb-4'>Demo Credentials</p>
                        <div className='space-y-3'>
                            <div className='bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/30 rounded-xl p-4 hover:border-blue-400/50 transition-all duration-300'>
                                <p className='text-xs font-bold text-blue-300 mb-1'>👤 EMPLOYEE</p>
                                <p className='text-sm text-white font-mono'>a@a.com • 123</p>
                            </div>
                            <div className='bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-xl p-4 hover:border-purple-400/50 transition-all duration-300'>
                                <p className='text-xs font-bold text-purple-300 mb-1'>👑 ADMIN</p>
                                <p className='text-sm text-white font-mono'>admin@me.com • 123</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Login
