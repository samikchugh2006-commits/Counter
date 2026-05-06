import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Counter: {count}</h1>

      <button onClick={() => setCount(count + 1)}>Increment</button>

      <button onClick={() => setCount(count - 1)}>Decrement</button>

      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}
import { MyContext } from "./Context";
import Child from "./Child";

function App() {
  const data = "Hello from Context API";

  return (
    <MyContext.Provider value={data}>
      <h1>Parent Component</h1>
      <Child />
    </MyContext.Provider>
  );
}

export default App;
