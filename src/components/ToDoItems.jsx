import React from "react";
import tick from "../assets/tick.png";
import not_tick from "../assets/not_tick.png";
import delete_icon from "../assets/delete_icon.png";

const ToDoItems = ({ text, id, isComplete, deleteTodo, toggle }) => {
  return (
    <div className="flex items-center my-4 gap-2">
      {/* Task text with tick */}
      <div onClick={()=>{toggle(id)}}className="flex flex-1 items-center cursor-pointer">
        <img src={isComplete? tick:not_tick} alt="tick" className="w-6 h-6" />
        <p
          className={`ml-2 text-[17px] text-slate-800 ${
            isComplete ? "line-through text-slate-500" : ""
          }`}
        >
          {text}
        </p>
      </div>

      {/* Delete button */}
      <img
        onClick={() => deleteTodo(id)}
        src={delete_icon}
        alt="delete"
        className="w-4 h-4 cursor-pointer"
      />
    </div>
  );
};

export default ToDoItems;
