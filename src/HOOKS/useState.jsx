import React, { useState } from "react";

function UseStatecounter() {
  const initialvalue = 0;

  const [count, setCount] = useState(initialvalue);

  const Resetupdater = () => {
    setCount(initialvalue);
  };

  const Increamentupdater = () => {
    setCount(count + 1);
  };

  const Decreamentupdater = () => {
    setCount(count - 1);
  };

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={Increamentupdater}>increment</button>
      <button onClick={Decreamentupdater}>decrement</button>
      <button onClick={Resetupdater}>reset</button>
    </div>
  );
}

export default UseStatecounter;
