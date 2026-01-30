import React, { useState } from 'react'

function Home() {
  const [count, setCount] = useState(0);

  const handleButtonClick = (e) => {
    const text = e.target.innerText;
    if (text.trim() === "Increment") {
      setCount(prev => (prev + 1))
    }
    else{
      setCount(prev => (prev - 1))
    }

  }
  return (
    <div>
      <div style={{ width: "300px", backgroundColor: "#fff", color: "black", padding: "10px 20px 20px 20px" }}>
        <h1 style={{ fontSize: "15px" }}>Counter App</h1>
        <p style={{ marginBottom: "0" }}>Count: {count}</p>
        <div>
          <button style={{
            height: "45px", backgroundColor: "#e3e3e3", border: "1px solid black",
            color: "black", marginTop: "15px", marginRight: "15px"
          }} onClick={handleButtonClick}>Increment</button>
          <button style={{
            height: "45px", backgroundColor: "#e3e3e3", border: "1px solid black",
            color: "black", marginTop: "15px", marginRight: "15px"
          }} onClick={handleButtonClick}>Decrement</button>
        </div>
      </div>
    </div>
  )
}

export default Home