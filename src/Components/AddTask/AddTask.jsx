import "./addTask.scss";

function AddTask({ task, setTask, list, setList }) {
  const handleInput = (e) => {
    setTask(e.target.value);
  };

  function handleTask() {
    if (task.trim() === "") return; 
    setList([...list, { id: Date.now(), task: task, completed: false }]);
    setTask("");
  }

  return (
    <div className="addCont">
      <h1 className="addHead">To do List</h1>
      <div className="inputCont">
        <input
          type="text"
          value={task}
          className="addInput"
          placeholder="Enter your task"
          onChange={handleInput}
        />
        <button className="addBtn" onClick={handleTask}>
          Add
        </button>
      </div>
    </div>
  );
}
export default AddTask;
