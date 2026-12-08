import { useState, useEffect } from "react";

export default function Counter({ id }) {
    useEffect(() => {
    console.log('ACounter.jsx render')
  })

    const [count, setCount] = useState(0)
    const [inputValue, setInputValue] = useState(0);

     const handleAddInput = () => {
    setCount(count + Number(inputValue));
  };

    return (
        <div>
            <p>{id}</p>
            <p>숫자: {count} </p>
            <button onClick={() => setCount(count + 1)}>+1</button>
            <button onClick={() => setCount(count - 1)}>-1</button>
            <button onClick={() => setCount(count * 2)}>*2</button>
            <button onClick={() => setCount(0)}>0</button>
             <div style={{ marginTop: "10px" }}>
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={handleAddInput}>입력한 만큼 더하기</button>
      </div>
        </div>

    )
}