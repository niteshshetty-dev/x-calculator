import { useState } from "react";
import "./Calculator.css";

export default function Calculator() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const calculateResult = (expression) => {
    try {
      const sanitized = expression.replace(/[^0-9+\-*/().]/g, "");
      return Function(`"use strict"; return (${sanitized})`)();
    } catch {
      return "Error";
    }
  };

  function handleCalculation(value) {
    if (value === "C") {
      setInput("");
      setOutput("");
    } else if (value === "=") {
      //eval()
      setOutput(calculateResult(input));
    } else {
      setInput(input + value);
    }
  }
  return (
    <div className="calulator">
      <h1>React Calculator</h1>
      <div className="input-container">
        <input type="text" value={input} />
      </div>
      <div className="output">{output}</div>
      <div className="button-container">
        {[7, 8, 9, "+", 4, 5, 6, "-", 1, 2, 3, "*", "C", 0, "=", "/"].map(
          (item, index) => (
            <button
              key={index}
              value={item}
              onClick={(e) => handleCalculation(e.target.value)}
            >
              {item}
            </button>
          )
        )}
      </div>
    </div>
  );
}
