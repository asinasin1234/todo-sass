import "./App.scss";
import AddTask from "./Components/AddTask/AddTask";
import Task from "./Components/Task/Task";
import { useEffect, useState } from "react";

function App() {
  const [task, setTask] = useState(""); 
  const [list, setList] = useState(() => {
    let local = localStorage.getItem("todo");
    return local ? JSON.parse(local) : [];
  });

  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(list));
  }, [list]);

  return (
    <div className="todo">
      <AddTask task={task} setTask={setTask} list={list} setList={setList} />
      <Task list={list} setList={setList} />
    </div>
  );
}

export default App;
