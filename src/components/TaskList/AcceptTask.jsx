import React from 'react'

const AcceptTask = ({task, data}) => {
  
  const handleComplete = () => {
    const employees = JSON.parse(localStorage.getItem('employees'));
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    
    employees.forEach((emp) => {
      if(emp.email === data.email){
        emp.tasks.forEach((t) => {
          if(t.title === task.title && t.date === task.date){
            t.active = false;
            t.completed = true;
            emp.taskSummary.active -= 1;
            emp.taskSummary.completed += 1;
          }
        });
        loggedInUser.data = emp;
      }
    });
    
    localStorage.setItem('employees', JSON.stringify(employees));
    localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));
    window.location.reload();
  };
  
  const handleFailed = () => {
    const employees = JSON.parse(localStorage.getItem('employees'));
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    
    employees.forEach((emp) => {
      if(emp.email === data.email){
        emp.tasks.forEach((t) => {
          if(t.title === task.title && t.date === task.date){
            t.active = false;
            t.failed = true;
            emp.taskSummary.active -= 1;
            emp.taskSummary.failed += 1;
          }
        });
        loggedInUser.data = emp;
      }
    });
    
    localStorage.setItem('employees', JSON.stringify(employees));
    localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));
    window.location.reload();
  };
  
  return (
    <div className='flex-shrink-0 w-[320px] bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 backdrop-blur-sm border border-yellow-500/30 rounded-xl hover:shadow-lg hover:shadow-yellow-500/30 transition-all duration-300 hover:scale-[1.02]'>
        <div className='flex justify-between items-center px-5 py-4 border-b border-yellow-500/20'>
            <span className='bg-yellow-500/30 text-yellow-200 text-xs font-bold px-3 py-1.5 rounded-full border border-yellow-400/50'>
                ⏳ ACTIVE
            </span>
            <h4 className='text-xs text-gray-300'>{task.date}</h4>
        </div>
        <div className='p-5'>
            <h2 className='text-xl font-bold text-white mb-3'>{task.title}</h2>
            <p className='text-sm text-gray-300 leading-relaxed mb-2'>{task.description}</p>
            <div className='flex gap-2 mt-3'>
                <span className='text-xs px-2 py-1 bg-yellow-500/20 text-yellow-300 rounded border border-yellow-500/30'>{task.category}</span>
                <span className='text-xs px-2 py-1 bg-purple-500/20 text-purple-300 rounded border border-purple-500/30'>{task.priority}</span>
            </div>
        </div>
        <div className='px-5 pb-5 flex gap-3'>
            <button onClick={handleComplete} className='flex-1 py-2.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-green-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300'>
                Mark Completed
            </button>
            <button onClick={handleFailed} className='flex-1 py-2.5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300'>
                Mark Failed
            </button>
        </div>
    </div>
  )
}

export default AcceptTask
