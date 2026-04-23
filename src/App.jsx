import { useState } from "react"
import { v4 as uuidv4 } from "uuid";
import "./App.css"
import { TaskItem } from "./components/TaskItem.component/TaskItem.component";

const App=()=>{
   const[tasksList,updateTaskList]=useState([])
   const [taskName,updateTaskName]=useState("")
   const [taskStatus,updateTaskStatus]=useState("Not Started")
   const [isSelectClicked,updateSelectBtn]=useState(false)
   const onClickSubmit=(event)=>{
      event.preventDefault()
      let taskObjList=[...tasksList]
      let newTaskObj={
          id:uuidv4(),
          taskName:taskName,
          taskStatus:taskStatus
      }
      taskObjList.push(newTaskObj)
      updateTaskList(taskObjList)
      updateTaskName("")
      updateTaskStatus("Not Started")
   }

   const updateTaskFunc=(event)=>{
       const taskVal=event.target.value;
       updateTaskName(taskVal)
   }

  const updateTaskStatusFunc=(event)=>{
     const taskStatVal=event.target.value
     updateTaskStatus(taskStatVal)
  }
  
  const onClickDel=(id)=>{
     const newUpdatedTaskList=tasksList.filter((eachItem)=>eachItem.id!==id)
     updateTaskList(newUpdatedTaskList)
  }
  
  const onClickSelect=()=>{
     updateSelectBtn(!isSelectClicked)
  }
  
  const updateTaskDetails=(id)=>{
      let updatedData=tasksList.map((eachItem)=>{
           if(eachItem.id===id){
               eachItem.taskStatus="Completed"
               return eachItem
           }
           return eachItem
      })
      console.log(updatedData)
  }

   return (
   <div className="bg-container">
      <div className="card">
         <h1 className="header">TodoList</h1>
        <form onSubmit={onClickSubmit}> 
          <div>
          <label htmlFor="task">Task: </label>
          <input type="text" value={taskName} className="form-control" onChange={updateTaskFunc} placeholder="Please enter the task" id="task" />
          </div>
          <div>
          <label htmlFor="status">Status: </label>
          <select  onChange={updateTaskStatusFunc} value={taskStatus} className="drop-down-styles">
            <option value="Not Started">Not Started</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
          </div>
          <button type="submit">Save</button>
        </form>
        <div className="tasks-container">
           {tasksList.length>0 && <button onClick={onClickSelect} className="select-btn" >{isSelectClicked?"UN-SELECT":"SELECT"}</button>}
           {tasksList.map((eachTask,index)=>{
              return <TaskItem chckBoxFunc={updateTaskDetails} showCheckbox={isSelectClicked} delFunc={onClickDel} indexNum={index} taskData={eachTask} key={eachTask.id}/>
           })}
        </div>
      </div>
   </div>)
}

export default App