import React, { useEffect } from 'react'

export default function Child1(props) {

    const data = 'data from child 1'

    return (
        <div>Child1 <button onClick={() => {
            props.setLiftedData(data)
        }}>Send data to child 2</button></div>
    )
}
