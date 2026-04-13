import React, { useState } from 'react'
import Header from '../Employeedashboardcomponents.jsx/header'
import TaskNumbers from '../Employeedashboardcomponents.jsx/TaskNumbers'
import Tasklist from '../TaskList/Tasklist'

function EmployeeDashboard({data,changeuser}) {
    const [taskcount, settaskCount] = useState(data.taskCount)
    console.log(data)
    return (
        <>
            <div className='min-h-screen sm:p-10 p-5 bg-[#1C1C1C] space-y-5'>
                <Header data={data}  changeuser={changeuser}/>
                <TaskNumbers taskcount={taskcount}/>
                <Tasklist data={data} settaskCount={settaskCount}/>
                
            </div>

        </>
    )
}

export default EmployeeDashboard
