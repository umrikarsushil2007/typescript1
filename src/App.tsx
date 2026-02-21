import { useState } from "react";
function App() {

  const[count,setCount] = useState<number>(0);

  const increment = (): void => {
    setCount(count + 1);
  };
  return (
    <div>
      <h1>React+Typescript Example - 2500030941 - Umrikar Sushil Amit</h1>
      <h2>Count: {count}</h2>
      <button onClick={increment}>Increment</button>
    </div>
  );
}

export default App;