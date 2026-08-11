import { useState } from "react";
import { Button } from "./button";

export interface TodoProps {
  id: string;
  text: string;
  completed: boolean;
  handleClick?: () => void;
  deleteClick?: () => void;
}

export function TodoListItem({id, text, completed, handleClick = () => {}, deleteClick = () => {}}: TodoProps) {
    return (
        <div key={id} className={`py-2 flex items-start border rounded-md ${completed ? 'bg-green-100' : 'bg-white'} my-2 justify-between`}> 
            <p>{id}</p>  
            <p className={completed ? 'line-through text-gray-400' : ''}>{text}</p>
            <p>{completed ? 'Completed' : 'Not Completed'}</p>
            <Button label={completed ? 'Mark as Incomplete' : 'Mark as Complete'} onClick={handleClick} variant='primary' />
            <Button label="Delete" onClick={deleteClick} variant='danger' />
        </div>
    )
}

export function TodoList() {
    const [inputText, setInputText] = useState('');
    const addTodo = () => {
      if (inputText.trim() === '') return;
      const newTodo: TodoProps = {
        id: (crypto.randomUUID()).toString(),
        text: inputText,
        completed: false,
      };
      setTodos(prevTodos => [...prevTodos, newTodo]);
      setInputText('');
    }
    const [todos, setTodos] = useState<TodoProps[]>([
      { id: "1", text: "Learn React", completed: false },
      { id: "2", text: "Build Counter", completed: true },
    ]);
    return(
      <div className="bg-gray-50  flex flex-col">
        <div className="bg-gray-50  flex gap-2">
        <input type='text' placeholder="Add a new todo..." value={inputText} onChange={(e) => setInputText(e.target.value)} className="border rounded-sm p-2 mb-2 w-80" />
        <Button label="Add Todo" onClick={addTodo} variant='primary' />
        </div>
      <div className="bg-gray-50 flex-col">
        {todos.length === 0 && <p className="text-gray-500">No todos available. Add a new todo!</p>}
        {
          todos.map(todo => (
            <TodoListItem
              key={todo.id}
              id={todo.id}
              text={todo.text}
              completed={todo.completed}
              handleClick={() => {
                setTodos(prevTodos => prevTodos.map(t => 
                  t.id === todo.id ? { ...t, completed: !t.completed } : t
                ));
              }}
              deleteClick={() => {
                setTodos(prevTodos => prevTodos.filter(t => t.id !== todo.id));
              }}
            />
          ))
        }
      </div>
      </div>
    );
}

