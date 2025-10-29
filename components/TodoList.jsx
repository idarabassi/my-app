import { useState } from 'react';
import TdItems from './Todoitems'
import Todoitems from './Todoitems';

export default function TodoList({todo,onToggle,onDelete}) {
  

  if (todo.length === 0){
    return(
      <p className="text -center text- gray-500 py-8">
        No todos available
      </p>
    )
  }
  return(
<div className="space-y-2">
        {todo.map((todo) =>{
          <Todoitems
          key={todo.id}
           todos={todos}
          onToggle={onToggle}
          onDelete={onDelete}
          
          
          />

  } )}
    </div>
  )
    
}

