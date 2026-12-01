import React, { useState } from 'react'
import MyContext from "./myContext";

function MyContextProvider(props) {
    const [data, setData] = useState('')
    const [state, setState] = useState({})

    return (
        <MyContext.Provider value={{ data, setData, state, setState }} >
            {props.children}
        </MyContext.Provider>
    )
}

export default MyContextProvider