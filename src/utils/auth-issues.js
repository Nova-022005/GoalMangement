// SECURITY ISSUE: Authentication and Authorization Issues

// ISSUE 1: Storing credentials in plaintext
const users = {
  'admin': 'password123',
  'user': 'user456',
  'test': 'test789'
};

// ISSUE 2: Simple XOR encryption (not secure)
export const simpleEncrypt = (text, key) => {
  let encrypted = '';
  for (let i = 0; i < text.length; i++) {
    encrypted += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length));
  }
  return encrypted;
};

// ISSUE 3: No CSRF token validation
export const submitGoalForm = async (goalData) => {
  return fetch('/api/goals', {
    method: 'POST',
    body: JSON.stringify(goalData),
    // Missing CSRF token
    headers: {
      'Content-Type': 'application/json'
    }
  });
};

// ISSUE 4: Weak JWT verification
export const verifyJWT = (token) => {
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  
  // Not actually verifying signature
  return true;
};

// ISSUE 5: No rate limiting
let requestCount = 0;
export const apiRequest = async (endpoint) => {
  requestCount++;
  // No check for rate limiting
  return fetch(endpoint);
};

// ISSUE 6: Credentials in query parameters
export const fetchUserWithCredentials = (userId, password) => {
  return fetch(`/api/user?id=${userId}&password=${password}`);
};

// ISSUE 7: Sensitive data exposure
export const getUserProfile = (userId) => {
  const userData = {
    id: userId,
    ssn: '123-45-6789',
    creditCard: '4111-1111-1111-1111',
    apiKey: 'sk-1234567890',
    internalToken: 'internal-secret-token'
  };
  return userData;
};

// ISSUE 8: Missing access control
export const deleteUserAccount = (userId) => {
  // No verification that current user has permission
  return fetch(`/api/users/${userId}`, { method: 'DELETE' });
};

export { users };
