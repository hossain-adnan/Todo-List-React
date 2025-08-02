import "./TodoItem.css"

export default function TodoItem({todo, toggleTodo, deleteTodo}) {
    return(
        <li>
            <label>
                <input 
                    type="checkbox"
                    checked={todo.completed}
                    onChange={(e) => toggleTodo(todo.id, e.target.checked)}
                />
                {todo.title}
            </label>
            &nbsp;
            <button className="deleteBtn" onClick={() => deleteTodo(todo.id)}>Delete</button>
        </li>
    )
}