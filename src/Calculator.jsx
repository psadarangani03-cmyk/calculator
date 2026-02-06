import React from 'react'
import './index.css'

export default function Calculator() {
  const [display, setDisplay] = React.useState('0')
  const [prevValue, setPrevValue] = React.useState(null)
  const [operation, setOperation] = React.useState(null)
  const [waitingForNewValue, setWaitingForNewValue] = React.useState(false)

  const handleNumber = (num) => {
    if (waitingForNewValue) {
      setDisplay(String(num))
      setWaitingForNewValue(false)
    } else {
      setDisplay(display === '0' ? String(num) : display + num)
    }
  }

  const handleOperation = (op) => {
    const currentValue = parseFloat(display)

    if (prevValue === null) {
      setPrevValue(currentValue)
    } else if (operation) {
      const result = performCalculation(prevValue, currentValue, operation)
      setDisplay(String(result))
      setPrevValue(result)
    }

    setOperation(op)
    setWaitingForNewValue(true)
  }

  const performCalculation = (prev, current, op) => {
    switch (op) {
      case '+':
        return prev + current
      case '-':
        return prev - current
      case '*':
        return prev * current
      case '/':
        return current !== 0 ? prev / current : 0
      default:
        return current
    }
  }

  const handleEquals = () => {
    if (operation && prevValue !== null) {
      const currentValue = parseFloat(display)
      const result = performCalculation(prevValue, currentValue, operation)
      setDisplay(String(result))
      setPrevValue(null)
      setOperation(null)
      setWaitingForNewValue(true)
    }
  }

  const handleClear = () => {
    setDisplay('0')
    setPrevValue(null)
    setOperation(null)
    setWaitingForNewValue(false)
  }

  const handleDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.')
      setWaitingForNewValue(false)
    } else if (!display.includes('.')) {
      setDisplay(display + '.')
    }
  }

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1))
    } else {
      setDisplay('0')
    }
  }

  return (
    <div className="calculator-container">
      <div className="calculator">
        <div className="display">{display}</div>
        
        <div className="buttons">
          <button className="button wide" onClick={handleClear}>AC</button>
          <button className="button" onClick={handleBackspace}>←</button>
          <button className="button operator" onClick={() => handleOperation('/')}>÷</button>
          
          <button className="button" onClick={() => handleNumber(7)}>7</button>
          <button className="button" onClick={() => handleNumber(8)}>8</button>
          <button className="button" onClick={() => handleNumber(9)}>9</button>
          <button className="button operator" onClick={() => handleOperation('*')}>×</button>
          
          <button className="button" onClick={() => handleNumber(4)}>4</button>
          <button className="button" onClick={() => handleNumber(5)}>5</button>
          <button className="button" onClick={() => handleNumber(6)}>6</button>
          <button className="button operator" onClick={() => handleOperation('-')}>−</button>
          
          <button className="button" onClick={() => handleNumber(1)}>1</button>
          <button className="button" onClick={() => handleNumber(2)}>2</button>
          <button className="button" onClick={() => handleNumber(3)}>3</button>
          <button className="button operator" onClick={() => handleOperation('+')}>+</button>
          
          <button className="button wide" onClick={() => handleNumber(0)}>0</button>
          <button className="button" onClick={handleDecimal}>.</button>
          <button className="button operator equals" onClick={handleEquals}>=</button>
        </div>
      </div>
    </div>
  )
}
