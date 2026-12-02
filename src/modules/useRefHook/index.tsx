import React, { useRef, useState } from 'react'

export default function UseRefHook() {
    const ref = useRef(null)
    const dataRef = useRef('')
    const [first, setFirst] = useState('')
    console.log('outer console', first);

    return (
        <div>UseRefHook
            <p className='textElement' id='numbers'>1111</p>
            <p ref={ref}>test</p>
            <p onClick={() => {
                // console.log(ref);
                ref.current.style.backgroundColor = 'red'
                ref.current.innerText = dataRef.current
                // let el = document.getElementById('numbers')
                // let el = document.getElementsByClassName('textElement')
                // let el = document.getElementsByTagName('p')
                // let el = document.querySelector('p')
                // let el = document.querySelectorAll('p')
                // console.log(el);
                console.log(dataRef.current);
                
            }}>click</p>
            <input type='text' onChange={(e) => {
                // setFirst(e.target.value)
                dataRef.current = e.target.value
            }} />
        </div>
    )
}
