import React, { useState } from "react"
import Child1 from "./child1";
import Child2 from "./child2";

function Global() {
    const [liftedData, setLiftedData] = useState('')
    
    return (
        <div>global
            <Child1 setLiftedData={setLiftedData}></Child1>
            <Child2 liftedData={liftedData}></Child2>
        </div>
    )
}

export default Global;