import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import FailedTask from './FailedTask'
import CompleteTask from './CompleteTask'

const TaskList = ({data}) => {
  return (
    <div className='mt-10'>
        <h2 className='text-2xl font-semibold text-white mb-5'>Your Tasks</h2>
        <div id='tasklist' className='overflow-x-auto w-full flex items-start py-5 gap-5 flex-nowrap'>
        
        { data?.tasks?.map((elem,index)=>{
            

            if(elem.active){
                return <AcceptTask key={index} task={elem} data={data} />
            }
            else if(elem.completed){
                return <CompleteTask key={index} task={elem} data={data} />
            }
            else if(elem.failed){
                return <FailedTask key={index} task={elem} data={data} />
            }
            else{
                return <NewTask key={index} task={elem} data={data} />
            }


        })}


        

        </div>
    </div>
  )
}

export default TaskList
