import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  // Use the previous value so that quick clicks are never lost
  const increment = () => setCount((prevCount) => prevCount + 1);
  const decrement = () => setCount((prevCount) => prevCount - 1);

  return (
    <div>
      <h1>Counter App</h1>
      <p>Count: {count}</p>
      <button type="button" onClick={increment}>
        Increment
      </button>
      <button type="button" onClick={decrement}>
        Decrement
      </button>
    </div>
  );
}

export default App;
