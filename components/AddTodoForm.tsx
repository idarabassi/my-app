import {useState} from 'react';



export default function AddTodoForm({ onAddTodo }) {

    const [input, setInput] = useState("");

    const handleSubmit = (e)=> {

        e.preventDefault();
        if (input.trim()){
            onAddTodo(input.trim());
            setInput("");
        }
    }

    return (
        <form onSubmit={handleSubmit} className="mb-4">
            <div className=' flex gap-8'>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder='Add new task'
                    className='flex-1 px-4 py-2 border-gray-300 rounded-lg focus:outline-none focus:ring'
                />
                <button className='px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition'>
                    Add 
                </button>
            </div>
        </form>
    );
}
