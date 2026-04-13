import React, { useEffect, useState } from 'react'
import AcceptTask from './AcceptTask'
import FailedTask from './FailedTask'
import Newtask from './Newtask'
import CompleteTask from './CompleteTask'

function Tasklist({ data ,settaskCount}){
    const [tasks, setTasks] = useState(data.tasks)
    
    function updatetaskcount(type) {
        settaskCount(pre => {
            const updated = {
                ...pre,
                active: type === 'active' ? pre.active + 1 : (type === 'completed' || type === 'failure' ? pre.active - 1 : pre.active),
                newTask: type === 'active' ? pre.newTask - 1 :pre.newTask,
                completed: type === 'completed' ? pre.completed + 1 : pre.completed,
                failure: type === 'failure' ? pre.failure + 1 : pre.failure
            }

            const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'))
            loggedInUser.data.taskCount = updated;
            localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));
            
            //updated in employees section
            const employees=JSON.parse(localStorage.getItem('employees'))
            const empIndex=employees.findIndex((emp)=>emp.id===loggedInUser.data.id)
            console.log(empIndex);
            
            employees[empIndex].taskCount=updated
            localStorage.setItem('employees',JSON.stringify(employees))

            return updated;

        })

    }
    function updatetask(updatedtask) {
        setTasks(pre =>{
           const updatetaskstatus=pre.map(t => t.title === updatedtask.title ? updatedtask : t)
            const loggedInUser=JSON.parse(localStorage.getItem('loggedInUser')) 
            loggedInUser.data.tasks=updatetaskstatus
            console.log(loggedInUser);
            localStorage.setItem('loggedInUser',JSON.stringify(loggedInUser))
            //updated in employees section
            const employees=JSON.parse(localStorage.getItem('employees'))
            const empIndex=employees.findIndex((emp)=>emp.id===loggedInUser.data.id)
            console.log(empIndex);
            
            employees[empIndex].tasks=updatetaskstatus
            localStorage.setItem('employees',JSON.stringify(employees))
            return updatetaskstatus;
    })
    }

    useEffect(() => {
        console.log(tasks);
        console.log(data)
    }, [tasks])

    return (
        <div id='tasklist' className=' h-96 w-full flex mt-10   gap-3 py-10 overflow-x-auto'>
            {tasks.map((e, id) => {

                if (e.active) {
                    return <AcceptTask key={id} taskdata={e} onupdate={updatetask} updatetaskcount={updatetaskcount} data={data} />
                }
                if (e.newTask) {
                    return <Newtask key={id} taskdata={e} onupdate={updatetask} data={data} updatetaskcount={updatetaskcount} />
                }
                if (e.completed) {
                    return <CompleteTask key={id} taskdata={e} onupdate={updatetask} />
                }
                if (e.failure) {
                    return <FailedTask key={id} taskdata={e} onupdate={updatetask} />
                }
            }
            )}
        </div>
    )
}

export default Tasklist
