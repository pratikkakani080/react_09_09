import { useCallback, useEffect, useMemo, useState } from 'react';
import Counter from './counter';

const ECalc = () => {
    const [count, setCount] = useState(0);
    const [todos, setTodos] = useState([]);

    const increment = useCallback(() => {
        setCount((c) => c + 1)
    }, [])

    const addTodo = () => {
        setTodos((t) => [...t, "New Todo"]);
    };

    return (
        <div>
            <div>
                <h2>My Todos</h2>
                {todos.map((todo, index) => {
                    return <p key={index}>{todo}</p>;
                })}
                <button onClick={addTodo}>Add Todo</button>
            </div>
            <hr />
            <Counter {...{ count, increment }} />
        </div>
    );
};

export default ECalc;



