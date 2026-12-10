import React, { useContext, useEffect } from "react";
import MyContext from "../../lib/context/myContext.js";
import { useDispatch } from "react-redux";
import { decreaseCount, increaseCount } from "../../lib/redux/slices/mySlice.js";

export default function Child1(props) {
  const contextValues = useContext(MyContext);
  const dispatch = useDispatch();

  const data = "data from child 1";

  return (
    <div>
      Child1{" "}
      <button
        onClick={() => {
          // props.setLiftedData(data)
          contextValues.setData(data);
        }}
      >
        Send data to child 2
      </button>
      <button onClick={() => dispatch(increaseCount())}>Increase by 1</button>
      <button onClick={() => dispatch(decreaseCount())}>Decrease by 1</button>
    </div>
  );
}
