import { useEffect, useState } from 'react'
import './App.css'
import Form from "./Form.jsx"
import TodoList from "./TodoList.jsx"

function App() {
  const [todos, setTodos] = useState(()=> {
    const localData = localStorage.getItem("ITEMS");
    if (localData === null) return [];
    return JSON.parse(localData);
  });

  //Set local storeage
  useEffect(() => {
    localStorage.setItem("ITEMS", JSON.stringify(todos))
  }, [todos]);

  // Log todos
  useEffect(() => {
    console.log("Updated todos:", todos);
  }, [todos]);

  function addTodo(title) {
    // if(title === "") return;
    setTodos((currentTodos) => {
      return [
        ...currentTodos, 
        { id: crypto.randomUUID(), title, completed: false }
      ];
    }); 
  }

  function toggleTodo(id, completed) {
    // find the todo from todos that matches the id
    // change the completed status to completed status
    setTodos(currentTodos => {
      return currentTodos.map(todo => {
        if (todo.id === id) return {...todo, completed};
        return todo;
      });
    })
  }

  function deleteTodo(id) {
    // rerender the Todolist except the TodoItem that matches the ID
    setTodos(currentTodos => {
      return currentTodos.filter(todo => todo.id !== id)
    });
  }

  return (
    <>
      <Form addTodo={addTodo}/>
      <h1>Todo List</h1>
      <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo}/>
    </>
  )
}

export default App
