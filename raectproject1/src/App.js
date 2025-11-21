import React, { useState } from "react";
import "./App.css";


function App() {
const [task, setTask] = useState("");
const [tasks, setTasks] = useState([]);


const addTask = () => {
if (task.trim() === "") return;
setTasks([...tasks, task]);
setTask("");
};


const deleteTask = (index) => {
setTasks(tasks.filter((_, i) => i !== index));
};


return (
<div className="container">
<h2>Simple Todo List</h2>


<div className="input-area">
<input
type="text"
value={task}
placeholder="Enter a task"
onChange={(e) => setTask(e.target.value)}
/>
<button onClick={addTask}>Add</button>
</div>


<ul>
{tasks.map((t, index) => (
<li key={index}>
{t}
<button className="del" onClick={() => deleteTask(index)}>X</button>
</li>
))}
</ul>
</div>
);
}


export default App;