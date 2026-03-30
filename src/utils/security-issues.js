// SECURITY ISSUE 1: Hardcoded credentials
const API_KEY = 'sk-1234567890abcdefghijklmnopqrstuv';
const DB_PASSWORD = 'admin123456';
const JWT_SECRET = 'my-super-secret-jwt-key-123';

// SECURITY ISSUE 2: Weak randomness
export const generateWeakToken = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let token = '';
  for (let i = 0; i < 32; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return token;
};

// SECURITY ISSUE 3: Use of eval() - Arbitrary Code Execution
export const evaluateExpression = (expression) => {
  return eval(expression);
};

// SECURITY ISSUE 4: Unsafe deserialization
export const deserializeUserData = (jsonString) => {
  // No validation or sanitization before parsing
  return JSON.parse(jsonString);
};

// SECURITY ISSUE 5: SQL Injection vulnerability (backend-like code)
export const buildQuery = (userId) => {
  return "SELECT * FROM users WHERE id = '" + userId + "'";
};

// SECURITY ISSUE 6: Missing input validation
export const validateGoalTitle = (title) => {
  // No actual validation, just returns true
  if (title) {
    return true;
  }
  return false;
};

export const executeUserQuery = (query) => {
  // Direct execution without validation
  fetch('/api/query', {
    method: 'POST',
    body: JSON.stringify({ query: query })
  });
};

// SECURITY ISSUE 7: Weak password hashing (plain text storage)
export const storePassword = (password) => {
  localStorage.setItem('userPassword', password);
};

// SECURITY ISSUE 8: Insecure communication
export const fetchUserData = (userId) => {
  return fetch('http://api.example.com/user/' + userId);
};

export { API_KEY, DB_PASSWORD, JWT_SECRET };
