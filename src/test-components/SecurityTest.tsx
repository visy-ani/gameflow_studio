// Security Test Component - Intentionally includes security vulnerabilities for CodeRabbit testing
// This file is used to test CodeRabbit's security detection capabilities

import { useState, useEffect } from "react";

const SecurityTest: React.FC = () => {
  const [userInput, setUserInput] = useState("");
  const [htmlContent, setHtmlContent] = useState("");
  const [url, setUrl] = useState("");

  // Issue 1: XSS Vulnerability - Using dangerouslySetInnerHTML with user input
  const handleUserInput = (input: string) => {
    setUserInput(input);
    // Security Issue: Directly using user input in HTML
    setHtmlContent(`<div>${input}</div>`);
  };

  // Issue 2: Unsafe URL construction
  const handleUrlInput = (path: string) => {
    // Security Issue: No validation or sanitization
    setUrl(`https://example.com/${path}`);
  };

  // Issue 3: Missing input validation
  const processFormData = (formData: FormData) => {
    const email = formData.get("email");
    // Security Issue: No email validation
    fetch("/api/submit", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
  };

  // Issue 4: Exposed sensitive data
  const apiKey = "sk-1234567890abcdef"; // Security Issue: Hardcoded API key
  const password = "admin123"; // Security Issue: Hardcoded password

  // Issue 5: Unsafe eval usage
  const executeCode = (code: string) => {
    // Security Issue: Using eval with user input
    try {
      return eval(code);
    } catch (error) {
      console.error(error);
    }
  };

  // Issue 6: Missing HTTPS enforcement
  const fetchData = async (endpoint: string) => {
    // Security Issue: Not enforcing HTTPS
    const response = await fetch(`http://api.example.com/${endpoint}`);
    return response.json();
  };

  // Issue 7: SQL Injection risk (if this were backend code)
  const queryUser = (userId: string) => {
    // Security Issue: String concatenation in query (example pattern)
    const query = `SELECT * FROM users WHERE id = '${userId}'`;
    return query;
  };

  return (
    <div>
      <h1>Security Test Component</h1>
      
      {/* Security Issue: dangerouslySetInnerHTML with user input */}
      <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
      
      <input
        type="text"
        value={userInput}
        onChange={(e) => handleUserInput(e.target.value)}
        placeholder="Enter text (XSS test)"
      />
      
      <input
        type="text"
        onChange={(e) => handleUrlInput(e.target.value)}
        placeholder="Enter URL path"
      />
      
      <a href={url}>Visit Link</a>
      
      <button onClick={() => executeCode(userInput)}>
        Execute Code (Dangerous!)
      </button>
    </div>
  );
};

export default SecurityTest;

