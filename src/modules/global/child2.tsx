import React, { useContext } from 'react'
import MyContext from "../../lib/context/myContext.js";

export default function Child2(props) {
  const contextValues = useContext(MyContext)
    console.log(contextValues);
    
  return (
    <div>Child2 {props.liftedData || contextValues.data}</div>
  )
}
