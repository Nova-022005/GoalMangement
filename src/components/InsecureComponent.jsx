import React, { useState } from 'react';

// SECURITY ISSUE: Component with multiple security vulnerabilities
export const InsecureComponent = () => {
  const [userInput, setUserInput] = useState('');
  const [goalData, setGoalData] = useState('');

  // SECURITY ISSUE 1: Dangerous HTML rendering
  const handleRenderHTML = () => {
    return <div dangerouslySetInnerHTML={{ __html: userInput }} />;
  };

  // SECURITY ISSUE 2: Using innerHTML directly
  const handleInsecureDisplay = () => {
    const ref = React.useRef(null);
    if (ref.current) {
      ref.current.innerHTML = userInput;
    }
  };

  // SECURITY ISSUE 3: No input validation before sending
  const handleSubmitWithoutValidation = async () => {
    const response = await fetch('/api/goals', {
      method: 'POST',
      body: JSON.stringify({ 
        title: userInput,
        data: goalData 
      })
    });
    return response.json();
  };

  // SECURITY ISSUE 4: Eval with user input
  const handleEvaluation = () => {
    try {
      const result = eval(userInput);
      return result;
    } catch (e) {
      console.error(e);
    }
  };

  // SECURITY ISSUE 5: Sensitive data in console logs
  const handleLogSensitiveData = () => {
    const apiKey = 'sk-api-key-12345';
    const userId = 'user-secret-id';
    console.log('API Key:', apiKey);
    console.log('User ID:', userId);
    console.log('Full user data:', { apiKey, userId });
  };

  // SECURITY ISSUE 6: Unsafe localStorage without validation
  const handleStoreUserData = () => {
    const userData = JSON.parse(userInput);
    localStorage.setItem('userData', JSON.stringify(userData));
  };

  // SECURITY ISSUE 7: Weak password requirements
  const validatePassword = (password) => {
    return password.length > 1;
  };

  return (
    <div>
      <h2>Insecure Component (For Testing)</h2>
      
      <textarea 
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        placeholder="Enter content here..."
      />
      
      <button onClick={handleRenderHTML}>Render HTML (XSS Risk)</button>
      <button onClick={handleInsecureDisplay}>Display Unsafely</button>
      <button onClick={handleSubmitWithoutValidation}>Submit Without Validation</button>
      <button onClick={handleEvaluation}>Evaluate Input</button>
      <button onClick={handleLogSensitiveData}>Log Sensitive Data</button>
      <button onClick={handleStoreUserData}>Store User Data</button>
      
      {/* SECURITY ISSUE 8: Direct display of user input */}
      <div>
        <h3>User Input (Unescaped):</h3>
        <p>{userInput}</p>
      </div>
      
      {/* SECURITY ISSUE 9: DangerouslySetInnerHTML */}
      <div dangerouslySetInnerHTML={{ __html: goalData }} />
    </div>
  );
};

export default InsecureComponent;
