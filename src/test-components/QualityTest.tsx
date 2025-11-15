// Quality Test Component - Intentionally includes code quality issues for CodeRabbit testing
// This file is used to test CodeRabbit's code quality detection capabilities

import { useState, useEffect } from "react";

// Issue 1: Unused variable
const unusedVariable = "This is never used";

// Issue 2: Missing TypeScript types
const processData = (data) => {
  return data.map(item => item.value);
};

// Issue 3: Code duplication
const calculateTotal = (items: number[]) => {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i];
  }
  return total;
};

// Duplicate of calculateTotal
const sumItems = (items: number[]) => {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i];
  }
  return total;
};

// Issue 4: Missing error handling
const fetchUserData = async (userId: string) => {
  const response = await fetch(`/api/users/${userId}`);
  const data = await response.json();
  return data;
};

// Issue 5: Inefficient re-renders
const QualityTest: React.FC = () => {
  const [count, setCount] = useState(0);
  const [items] = useState([1, 2, 3, 4, 5]);
  
  // Issue: Missing dependency in useEffect
  useEffect(() => {
    console.log("Count changed:", count);
  }, []); // Should include 'count'
  
  // Issue: Unused state setter
  const [unusedState, setUnusedState] = useState(false);
  
  // Issue: Expensive calculation on every render
  const expensiveValue = items.reduce((acc, item) => {
    // Simulate expensive operation
    return acc + Math.pow(item, 2);
  }, 0);
  
  // Issue: Inline function in JSX (causes re-renders)
  return (
    <div>
      <h1>Quality Test Component</h1>
      <p>Count: {count}</p>
      <p>Expensive Value: {expensiveValue}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <button onClick={() => {
        // Inline function - should be extracted
        setCount(prev => prev + 1);
      }}>
        Another Increment
      </button>
    </div>
  );
};

export default QualityTest;

