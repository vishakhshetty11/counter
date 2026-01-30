import React, { useState } from 'react'

function Home() {
  const [values, setValues] = useState("")
  const [totalValue, setTotalValue] = useState("")

  const handleButtonClick = (e) => {
    console.log(e.target.innerText);

    setValues(prev => (prev + e.target.innerText))
  }
  const handleClear = (e) => {
    setValues("");
    setTotalValue("");
  }
  const handleCalculate = (e) => {
    if (values.trim() === "") {
      setTotalValue("Error")
      return
    }
    try {
      const total = eval(values).toString();
      setTotalValue(total);
    }
    catch {
      setTotalValue("Error")
    }
    return
  }
  return (
    <div>
      <div style={{ width: "300px", backgroundColor: "#fff", color: "black", padding: "10px 20px 20px 20px" }}>
        <h1 style={{ fontSize: "15px" }}>React Calculator</h1>
        <div>
          <input type='text' style={{ backgroundColor: "#fff", color: "black" }} readOnly value={values} />
        </div>
        <p style={{ marginBottom: "0" }}>{totalValue}</p>
        <div>
          <button style={{
            height: "45px", backgroundColor: "#e3e3e3", border: "1px solid black",
            color: "black", marginTop: "15px", marginRight: "15px"
          }} onClick={handleButtonClick}>7</button>
          <button style={{
            height: "45px", backgroundColor: "#e3e3e3", border: "1px solid black",
            color: "black", marginTop: "15px", marginRight: "15px"
          }} onClick={handleButtonClick}>8</button>
          <button style={{
            height: "45px", backgroundColor: "#e3e3e3", border: "1px solid black",
            color: "black", marginTop: "15px", marginRight: "15px"
          }} onClick={handleButtonClick}>9</button>
          <button style={{
            height: "45px", backgroundColor: "#e3e3e3", border: "1px solid black",
            color: "black", marginTop: "15px", marginRight: "15px"
          }} onClick={handleButtonClick}>+</button>
        </div>

        <div>
          <button style={{
            height: "45px", backgroundColor: "#e3e3e3", border: "1px solid black",
            color: "black", marginTop: "15px", marginRight: "15px"
          }} onClick={handleButtonClick}>4</button>
          <button style={{
            height: "45px", backgroundColor: "#e3e3e3", border: "1px solid black",
            color: "black", marginTop: "15px", marginRight: "15px"
          }} onClick={handleButtonClick}>5</button>
          <button style={{
            height: "45px", backgroundColor: "#e3e3e3", border: "1px solid black",
            color: "black", marginTop: "15px", marginRight: "15px"
          }} onClick={handleButtonClick}>6</button>
          <button style={{
            height: "45px", backgroundColor: "#e3e3e3", border: "1px solid black",
            color: "black", marginTop: "15px", marginRight: "15px"
          }} onClick={handleButtonClick}>-</button>
        </div>

        <div>
          <button style={{
            height: "45px", backgroundColor: "#e3e3e3", border: "1px solid black",
            color: "black", marginTop: "15px", marginRight: "15px"
          }} onClick={handleButtonClick}>1</button>
          <button style={{
            height: "45px", backgroundColor: "#e3e3e3", border: "1px solid black",
            color: "black", marginTop: "15px", marginRight: "15px"
          }} onClick={handleButtonClick}>2</button>
          <button style={{
            height: "45px", backgroundColor: "#e3e3e3", border: "1px solid black",
            color: "black", marginTop: "15px", marginRight: "15px"
          }} onClick={handleButtonClick}>3</button>
          <button style={{
            height: "45px", backgroundColor: "#e3e3e3", border: "1px solid black",
            color: "black", marginTop: "15px", marginRight: "15px"
          }} onClick={handleButtonClick}>*</button>
        </div>
        <div>
          <button style={{
            height: "45px", backgroundColor: "#e3e3e3", border: "1px solid black",
            color: "black", marginTop: "15px", marginRight: "15px"
          }} onClick={handleClear}>C</button>
          <button style={{
            height: "45px", backgroundColor: "#e3e3e3", border: "1px solid black",
            color: "black", marginTop: "15px", marginRight: "15px"
          }} onClick={handleButtonClick}>0</button>
          <button style={{
            height: "45px", backgroundColor: "#e3e3e3", border: "1px solid black",
            color: "black", marginTop: "15px", marginRight: "15px"
          }} onClick={handleCalculate}>=</button>
          <button style={{
            height: "45px", backgroundColor: "#e3e3e3", border: "1px solid black",
            color: "black", marginTop: "15px", marginRight: "15px"
          }} onClick={handleButtonClick}>/</button>
        </div>
      </div>
    </div>
  )
}

export default Home