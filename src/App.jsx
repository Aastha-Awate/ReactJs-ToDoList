import {useState} from 'react'
import './App.css'

function App() {
  const [task,setTask]=useState("");
  const [tasks,setTasks]=useState([]);

  //adding tasks
  function addTask(){
    if (task==="") return;
    setTasks([...tasks,{text:task,done:false}]);
    setTask("");
  }

  //toggle
  function toggleTask(index){
    const newTasks=[...tasks];
    newTasks[index].done=!newTasks[index].done;
    setTasks(newTasks);
  }

  return(
    <>
    <h2>TO-DO-LIST</h2>
    {/* input */}
    <div className="ip-box">
    <input type='text'
    value={task}
    placeholder='Enter a new task...'
    onChange={(e)=>setTask(e.target.value)}
    />

    {/* button */}
    <button onClick={addTask}>Add Task</button>
    </div>

    {/* list */}
    <ul>
      {tasks.map((t,index)=>(
        <li
        key={index} className='task-item'
        // onClick={()=>toggleTask(index)}
        // style={{
        //   cursor:"pointer",textDecoration: t.done ? "line-through":"none"
        // }}
        > <input
           type="checkbox"
           checked={t.done}
          onChange={() => toggleTask(index)}/>
           {/* Task text */}
      <span className={`task-text ${t.done ? "done" : ""}`}>
        {t.text}
      </span>
          <span className={t.done ? "completed" : "pending"}>
          {t.done ? " Completed!"  : " Pending..."}
          </span>

        </li>
      ))}
    </ul>
    </>
  );
}export default App;

