import { useContext } from "react";
import CountContext from "./context/Context";
import "./App.css";

function App() {
  const { count, increment, decrement, reset } = useContext(CountContext);

  return (
    <div className="counter-container">
      <h1>Counter</h1>
      <p>Count: {count}</p>
      <div className="button-group">
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default App;


