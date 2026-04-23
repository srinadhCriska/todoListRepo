import { AiOutlineDelete } from "react-icons/ai";
import { useState } from "react";

import "./TaskItem.component.css";

export const TaskItem = ({ taskData, indexNum, delFunc, showCheckbox,chckBoxFunc }) => {
  const [isChecked, updateCheckedBtn] = useState(false);

  const checkBoxFunc = (event) => {
    const itemId = event.target.value;
    if (event.target.checked) {
      chckBoxFunc(itemId)
      updateCheckedBtn(true);
    } else {
      updateCheckedBtn(false);
    }
  };
  

  const { id, taskName, taskStatus } = taskData;
  return (
    <div className="eachTask">
      {showCheckbox && (
        <input type="checkbox" value={id} onClick={checkBoxFunc} />
      )}
      <p className="task-number">{indexNum + 1}</p>
      <p className={`task-name ${isChecked&&"strike"}`}>{taskName}</p>
      <p className="task-status">{taskStatus}</p>
      <button onClick={() => delFunc(id)} className="del-btn">
        <AiOutlineDelete className="icon" />
      </button>
    </div>
  );
};
