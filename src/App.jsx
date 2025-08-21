import React, { useState } from 'react'
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store } from './store';
import { inputNumber, inputOperator, clearDisplay, MPlus, MMinus, MRecall, Equals } from './store';

import './App.css'

function Calculator() {
  const display = useSelector(state => state.calculator.display);
  const dispatch = useDispatch();

  const handleNumber = (number) => dispatch(inputNumber(number));
  const handleOperator = (op) => dispatch(inputOperator(op));
  const handleEquals = () => dispatch(Equals());
  const handleClear = () => dispatch(clearDisplay());
  const handleMPlus = () => dispatch(MPlus());
  const handleMMinus = () => dispatch(MMinus());
  const handleMRecall = () => dispatch(MRecall());

  return (
    <div className="calculator">
      <div className="display">{display}</div>
      <div className="buttons">
        <div className="memory">
          <button onClick={handleMPlus}>M+</button>
          <button onClick={handleMMinus}>M-</button>
          <button onClick={handleMRecall}>M</button>
        </div>
        <div className='number-buttons'>
          <div className="numbers">
            {[7, 8, 9, 4, 5, 6, 1, 2, 3].map(n => (
              <button key={n} onClick={() => handleNumber(String(n))}>{n}</button>
            ))}
            <button className="zero-btn" onClick={() => handleNumber('0')}>0</button>
            <button onClick={handleClear}>C</button>
          </div>
          <div className="operations">
            <button onClick={() => handleOperator('/')}>/</button>
            <button onClick={() => handleOperator('*')}>*</button>
            <button onClick={() => handleOperator('-')}>-</button>
            <button onClick={() => handleOperator('+')}>+</button>
            <button onClick={handleEquals}>=</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {

  return (
    <Provider store={store}>
      <Calculator />
    </Provider>
  )
}

export default App
