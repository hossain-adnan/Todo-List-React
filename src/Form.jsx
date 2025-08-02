import { useState } from "react";

export default function Form({ addTodo }) {
    
    const [item, setItem] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if(item === "") return;
        console.log(item);
        addTodo(item);
        setItem("");
    }

    return (
        <>
        <form onSubmit={handleSubmit}>
            <label htmlFor="item">List Items: </label>
            <input type="text" id="item" onChange={(e) => setItem(e.target.value)}/>
            <button> Add Todo </button>
        </form>
        </>
    )
}