// import { Button } from './button'
// import { Counter } from './counter'
// import { useState } from 'react';
// import { TodoListItem, TodoList } from './todo-list-item';
// import type { TodoProps } from './todo-list-item';
import { UsersList  } from "./usersList"

export default function App() {
  return (
    <div className="px-4 py-8 min-h-screen bg-gray-50 items-center flex flex-col">
        <UsersList/>
    </div>
  )
}
