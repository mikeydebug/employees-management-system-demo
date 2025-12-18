import React, { useState } from 'react'

const CreateTask = () => {


    const[taskTitle,settaskTitle] = useState('');
    const[description,setDescription] = useState('');
    const[date,setDate] = useState('');
    const[assignTo,setAssignTo] = useState('');
    const[category,setCategory] = useState('');
    const[priority,setPriority] = useState('');

    // Get employees from localStorage
    const employees = JSON.parse(localStorage.getItem('employees')) || [];


    const submitHandler=(e)=>{

        e.preventDefault();

        if(!taskTitle || !description || !date || !assignTo || !category || !priority){
            alert('Please fill all fields');
            return;
        }

        const newTask = {
            title: taskTitle,
            description: description,
            date: date,
            category: category,
            priority: priority,
            active: false,
            completed: false,
            failed: false
        };

        const data = JSON.parse(localStorage.getItem('employees'));
        
        if(!data || data.length === 0){
            alert('No employee data found. Please refresh the page.');
            return;
        }
        
        let taskAssigned = false;
        data.forEach((emp)=>{
            if(emp.name === assignTo){
                emp.tasks.push(newTask);
                emp.taskSummary.newTask = emp.taskSummary.newTask + 1;
                taskAssigned = true;
            }
        });

        if(!taskAssigned){
            alert('Employee not found! Please check the employee name.');
            return;
        }

        localStorage.setItem('employees', JSON.stringify(data));

        settaskTitle('');
        setDescription('');
        setDate('');
        setAssignTo('');
        setCategory('');
        setPriority('');

        alert('Task assigned successfully!');
        
        window.location.reload();
    }



    return (
    <div className='mb-10'>
        <div className='bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-xl rounded-3xl shadow-2xl p-6 md:p-8 border-2 border-gray-700/50 hover:border-purple-500/30 transition-all duration-500'>
            <h2 className='text-2xl md:text-3xl font-bold text-white mb-8 flex items-center gap-3'>
                <span className='text-4xl'>✨</span>
                <span className='bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent'>Create New Task</span>
            </h2>
            <form onSubmit={(e)=>{

                submitHandler(e);
            }} 
            action="" className='flex flex-col gap-5'>

                <div className='flex flex-col gap-2'>
                    <h3 className='text-sm font-bold text-gray-300 flex items-center gap-2'>
                        <span className='text-purple-400'>📝</span> Task Title
                    </h3>
                    <input 
                        value={taskTitle}
                        onChange={(e) => settaskTitle(e.target.value)}
                        type="text" 
                        placeholder='Make a UI Design' 
                        className='w-full px-5 py-3.5 bg-gray-700/70 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 hover:border-gray-500 transition-all duration-300 font-medium'
                    />
                </div>

                <div className='flex flex-col gap-2'>
                    <h3 className='text-sm font-bold text-gray-300 flex items-center gap-2'>
                        <span className='text-blue-400'>📄</span> Description
                    </h3>
                    <textarea 
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        cols="30" 
                        rows="4" 
                        placeholder='Describe the task in detail...'
                        className='w-full px-5 py-3.5 bg-gray-700/70 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-gray-500 transition-all duration-300 resize-none font-medium'
                    ></textarea>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                    <div className='flex flex-col gap-2'>
                        <h3 className='text-sm font-bold text-gray-300 flex items-center gap-2'>
                            <span className='text-green-400'>📅</span> Date
                        </h3>
                        <input 
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            type="date" 
                            className='w-full px-5 py-3.5 bg-gray-700/70 border-2 border-gray-600/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 hover:border-gray-500 transition-all duration-300 font-medium'
                        />
                    </div>

                    <div className='flex flex-col gap-2'>
                        <h3 className='text-sm font-bold text-gray-300 flex items-center gap-2'>
                            <span className='text-cyan-400'>👤</span> Assign To
                        </h3>
                        <select 
                            value={assignTo}
                            onChange={(e) => setAssignTo(e.target.value)}
                            className='w-full px-5 py-3.5 bg-gray-700/70 border-2 border-gray-600/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 hover:border-gray-500 transition-all duration-300 font-medium cursor-pointer'
                        >
                            <option value="">Select Employee</option>
                            {employees.map((emp, index) => (
                                <option key={index} value={emp.name}>{emp.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                    <div className='flex flex-col gap-2'>
                        <h3 className='text-sm font-bold text-gray-300 flex items-center gap-2'>
                            <span className='text-yellow-400'>🏷️</span> Category
                        </h3>
                        <select 
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className='w-full px-5 py-3.5 bg-gray-700/70 border-2 border-gray-600/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 hover:border-gray-500 transition-all duration-300 font-medium cursor-pointer'
                        >
                            <option value="">Select Category</option>
                            <option value="Design">🎨 Design</option>
                            <option value="Development">💻 Development</option>
                            <option value="Testing">🧪 Testing</option>
                            <option value="Marketing">📢 Marketing</option>
                            <option value="Documentation">📚 Documentation</option>
                            <option value="Bug Fix">🐛 Bug Fix</option>
                            <option value="Feature">✨ Feature</option>
                            <option value="Other">📋 Other</option>
                        </select>
                    </div>

                    <div className='flex flex-col gap-2'>
                        <h3 className='text-sm font-bold text-gray-300 flex items-center gap-2'>
                            <span className='text-red-400'>⚡</span> Priority
                        </h3>
                        <select 
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            className='w-full px-5 py-3.5 bg-gray-700/70 border-2 border-gray-600/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 hover:border-gray-500 transition-all duration-300 font-medium cursor-pointer'
                        >
                            <option value="">Select Priority</option>
                            <option value="High">🔴 High</option>
                            <option value="Medium">🟡 Medium</option>
                            <option value="Low">🟢 Low</option>
                        </select>
                    </div>
                </div>

                <button 
                    type="submit" 
                    onClick={submitHandler}
                    className='group w-full mt-6 px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white font-bold text-lg rounded-xl shadow-2xl hover:shadow-purple-500/60 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 border-2 border-purple-400/30 relative overflow-hidden'
                >
                    <span className='relative z-10 flex items-center justify-center gap-3'>
                        <svg className='w-6 h-6 group-hover:rotate-12 transition-transform' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4v16m8-8H4' />
                        </svg>
                        Create Task
                    </span>
                    <div className='absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity'></div>
                </button>
            </form>
        </div>
        </div>
  )
}

export default CreateTask