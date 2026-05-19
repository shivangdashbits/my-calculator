import { useState, useRef } from "react";
import "./App.css";

function App() {
  const inputRef = useRef(null);
  const resultRef = useRef(null);
  const [result, setResult] = useState(0);

  function plus(e) {
    e.preventDefault();
    const inputVal = inputRef.current.value;
    const newResult = result + Number(inputVal);
    setResult(newResult);
  }

  function minus(e) {
    e.preventDefault();
    const inputVal = inputRef.current.value;
    const newResult = result - Number(inputVal);
    setResult(newResult);
  }

  function times(e) {
    e.preventDefault();
    const inputVal = inputRef.current.value;
    const newResult = result * Number(inputVal);
    setResult(newResult);
  }

  function divide(e) {
    e.preventDefault();
    const inputVal = Number(inputRef.current.value);
    if (inputVal === 0) {
      alert("Cannot divide by zero!");
      return;
    }
    const newResult = result / inputVal;
    setResult(newResult);
  }

  function resetInput(e) {
    e.preventDefault();
    inputRef.current.value = "";
  }

  function resetResult(e) {
    e.preventDefault();
    setResult(0);
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Simple Calculator</h1>
      <form>
        <input
          pattern="[0-9.]*"
          ref={inputRef}
          type="number"
          placeholder="Enter a number"
        />
        <div className="controls">
          <button className="btn-add"    onClick={plus}>   Add      </button>
          <button className="btn-sub"    onClick={minus}>  Subtract </button>
          <button className="btn-mul"    onClick={times}>  Multiply </button>
          <button className="btn-div"    onClick={divide}> Divide   </button>
          <button className="btn-reset"  onClick={resetInput}>  Reset Input  </button>
          <button className="btn-reset2" onClick={resetResult}> Reset Result </button>
        </div>
      </form>
      <p ref={resultRef} className="result">
        Result: {result}
      </p>
    </div>
  );
}

export default App;
