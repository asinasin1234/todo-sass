import "./task.scss";
import EditTask from "../EditTask/EditTask";
import { useState } from "react";

function Task({ list, setList }) {
  const [editIndex, setEditIndex] = useState(null);

  const handleTask = (index) => {
    const updated = list.map((li, i) =>
      i === index ? { ...li, completed: !li.completed } : li
    );
    setList(updated);
  };

  const deleteTask = (index) => {
    const update = list.filter((_, i) => i !== index);
    setList(update);
  };

  return (
    <div>
      <h2 className="taskHead">Task list</h2>
      <ul className="itemList">
        {list.map((li, index) => (
          <li className="listItem" key={li.id}>
            <label className="addedInput">
              <input
                type="checkbox"
                checked={li.completed}
                onChange={() => handleTask(index)}
              />
            </label>

            {editIndex === index ? (
              <EditTask
                list={li}
                index={index}
                setList={setList}
                cancelEdit={() => setEditIndex(null)}
              />
            ) : (
              <>
                <span
                  style={{
                    textDecoration: li.completed ? "line-through" : "none",
                  }}
                >
                  {li.task}
                </span>
                <button className="dltBtn" onClick={() => setEditIndex(index)}>
                  Edit
                </button>
                <button className="dltBtn" onClick={() => deleteTask(index)}>
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default Task;
