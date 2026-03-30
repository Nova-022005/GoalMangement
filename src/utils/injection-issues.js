// SECURITY ISSUE: Injection Attack Vulnerabilities

// ISSUE 1: Command Injection
export const executeCommand = (userInput) => {
  const command = `echo ${userInput}`;
  // Would execute shell command with user input
  return command;
};

// ISSUE 2: SQL Injection - Multiple variations
export const buildUserQuery = (username) => {
  return `SELECT * FROM users WHERE username='${username}'`;
};

export const buildGoalQuery = (goalId, userId) => {
  return "SELECT * FROM goals WHERE id=" + goalId + " AND user_id=" + userId;
};

export const updateGoalQuery = (goalId, title) => {
  return `UPDATE goals SET title='${title}' WHERE id=${goalId}`;
};

export const deleteGoalQuery = (goalId) => {
  return "DELETE FROM goals WHERE id='" + goalId + "'";
};

// ISSUE 3: LDAP Injection
export const buildLDAPQuery = (username) => {
  return `(&(uid=${username}))`;
};

// ISSUE 4: XPath Injection
export const buildXPathQuery = (userId) => {
  return `/users/user[@id='${userId}']`;
};

// ISSUE 5: NoSQL Injection
export const buildMongoQuery = (userId) => {
  const query = { userId: userId };
  // Directly using user input in query
  return query;
};

// ISSUE 6: URL Redirect without validation
export const redirectToUrl = (userProvidedUrl) => {
  window.location.href = userProvidedUrl;
};

// ISSUE 7: Header Injection
export const sendResponse = (userInput) => {
  return {
    headers: {
      'Location': userInput,
      'Custom-Header': userInput
    }
  };
};

// ISSUE 8: Path Traversal
export const readFile = (filename) => {
  return require('fs').readFileSync(`./data/${filename}`);
};

// ISSUE 9: CRLF Injection
export const setAuthCookie = (token) => {
  // Directly set user input in cookie
  return `auth=${token}`;
};

// ISSUE 10: Expression Language Injection
export const evaluateExpression = (expression) => {
  return new Function('return ' + expression)();
};
