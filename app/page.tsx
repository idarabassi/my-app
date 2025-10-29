"use client";

import {useState}from 'react'
import Todolist from "@/components/Todoitems";
import AddTodoForm from "@/components/AddTodoForm";
import TodoList from '@/components/TodoList';



export default function Home() {


const[todo,setTodos] = useState([
  {
    id:1,
    text:"learn next.js",
    completed:false,
  },
{
  id:1,
    text:"build a Todo app",
    completed:false,
}
])


  const addTodo = (text)=>{
    const newTodos = {
    id:Date.now(),
    text: text,
    completed:false,
    }
    setTodos([...todo,newTodos]);

  }

const toggleTodo = (Id) => {
  setTodos(todo.map(todo =>
    todo.id === selectedId? { ...todo, completed: !todo.completed } : todo
  ));
}

const deleteTodo = (selectedId) => {
  setTodos(todo.filter(todo => todo.id !== selectedId));
}



  return (
    <main className="container mx- auto p-8 max-w-2xl ">
   <h1 className ="text - 4xl font-bold mb-8 text-center">
    my Todo list
   </h1>


     <AddTodoForm onAddTodo={addTodo}/>

     <TodoList
     todo={todo}
     onToggle={toggleTodo}
     onDelete={deleteTodo}

/>
   <div className='mt-4 text-center text-gray-600'>
    {TodoList.filter(todo => !todo.completed).length}task remaining /
    {'Total Totals:${todos.length}'}
   </div>

    </main>

  );
}