import React, { useContext, useEffect } from 'react'
import MyContext from "../../lib/context/myContext.js";

export default function Child1(props) {
    const contextValues = useContext(MyContext)
    

    const data = 'data from child 1'

    return (
        <div>Child1 <button onClick={() => {
            // props.setLiftedData(data)
            contextValues.setData(data)
        }}>Send data to child 2</button></div>
    )
}
