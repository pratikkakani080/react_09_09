import React, { memo, useMemo } from 'react'

function Counter({ count, increment }) {
    console.log('this is counter component');

    
    const calculation = useMemo(() => {
        return expensiveCalculation(count)
    }, [count])
    
    return (
        <div>
            Count: {count}
            <button onClick={increment}>+</button>
            <h2>Expensive Calculation</h2>
            {calculation}
            <p>Note that this example executes the expensive function also when you click on the Add Todo button.</p>
        </div>
    )
}

export default memo(Counter)

const expensiveCalculation = (num) => {
    console.log("Calculating...");
    for (let i = 0; i < 1000000000; i++) {
        num += 1;
    }
    return num;
};
