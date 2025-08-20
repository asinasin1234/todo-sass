import { useState } from "react";

function EditTask({ list, index, setList, cancelEdit }) {
  const [editText, setEditText] = useState(list.task);

  function saveEdit() {
    setList((prev) =>
      prev.map((li, i) => (i === index ? { ...li, task: editText } : li))
    );
    cancelEdit();
  }

  return (
    <>
      <input
        type="text"
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
        className="edit-input"
      />
      <button className="save-btn" onClick={saveEdit}>
        Save
      </button>
      <button className="cancel-btn" onClick={cancelEdit}>
        Cancel
      </button>
    </>
  );
}

export default EditTask;
