import {useState} from "react";
import TodoItem from "./Todoitems";


export default function Todoitems({ todo, onToggle, onDelete }) {
 
    return (


        <div className ="flex items-center gap-8 p-4 bg-white border border-gay-300 rounded -lg hover:shadow-md transition  shadow" >

         <input type="checked"
          checked={todo.completed}
          onChange={ ()=>onToggle (TodoList.id)}
          className="w-5 h-5 cursor-pointer"
                  />

                  <span className={todo.completed ? 'line-through text-gray-400' :  'text-gray-800'}>
                    {TodoList.text}
                  </span>

                    <button
                     onClick={() => onDelete(todo.id)} 
                    className="px-3 py-1text-red-600 hover:bg-red-50 rounded transimition colors">
                        Delete 
                    </button>
      </div>
    )
}