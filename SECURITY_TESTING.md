# Security Vulnerabilities Created for SonarQube Testing

This document lists all intentional security vulnerabilities created in the project for testing SonarQube detection capabilities.

## Files Created with Security Issues

### 1. **src/utils/security-issues.js**
- **Hardcoded Credentials**: API keys, passwords, and JWT secrets stored as plain text
- **Weak Randomness**: Using `Math.random()` for token generation (should use crypto APIs)
- **Unsafe Use of eval()**: Arbitrary code execution vulnerability
- **Unsafe Deserialization**: No validation before `JSON.parse()`
- **SQL Injection**: Building queries with string concatenation
- **Missing Input Validation**: Weak validation logic
- **Weak Password Storage**: Storing passwords in localStorage in plaintext
- **Insecure Communication**: Using HTTP instead of HTTPS

### 2. **src/utils/xss-vulnerable.js**
- **XSS via String Concatenation**: Direct HTML string building without sanitization
- **dangerouslySetInnerHTML**: React component rendering unsanitized HTML
- **Unsafe DOM Manipulation**: Using `element.innerHTML` with user input
- **Unsafe eval() with User Config**: Executing user-provided scripts
- **Unsafe Template Rendering**: Simple string replacement without proper escaping

### 3. **src/components/InsecureComponent.jsx**
- **dangerouslySetInnerHTML**: Multiple instances of unsafe HTML rendering
- **No Input Validation**: Submitting data without validation
- **eval() with User Input**: Evaluating user input as code
- **Logging Sensitive Data**: API keys and user IDs in console logs
- **Unsafe localStorage**: Parsing and storing unvalidated user data
- **Weak Password Validation**: Insufficient password requirements (length > 1)
- **XSS in JSX**: Directly rendering user input without escaping

### 4. **src/utils/auth-issues.js**
- **Plaintext Credential Storage**: User passwords stored in plaintext
- **Weak Encryption**: Custom XOR encryption (not cryptographically secure)
- **Missing CSRF Protection**: No CSRF tokens in form submissions
- **Weak JWT Verification**: Not verifying JWT signature
- **No Rate Limiting**: No protection against brute force attacks
- **Credentials in Query Parameters**: Passing sensitive data in URLs
- **Sensitive Data Exposure**: Returning SSN, credit card numbers, API keys
- **Missing Access Control**: No permission checks before deletion

### 5. **src/utils/injection-issues.js**
- **Command Injection**: Building shell commands with user input
- **SQL Injection (Multiple)**: Various SQL query construction methods vulnerable to injection
- **LDAP Injection**: Building LDAP queries without sanitization
- **XPath Injection**: Building XPath queries without sanitization
- **NoSQL Injection**: Direct user input in database queries
- **Open Redirect**: No validation of redirect URLs
- **Header Injection**: Setting response headers with user input
- **Path Traversal**: Reading files with user-controlled paths
- **CRLF Injection**: Unvalidated input in cookie setting
- **Expression Language Injection**: Using `Function()` with user input

## How to Test with SonarQube

1. Run SonarQube analysis:
   ```bash
   npm run sonarqube
   # or use your configured SonarQube command
   ```

2. Check the SonarQube dashboard for detected security issues

3. Expected detections should include:
   - **Critical**: Hardcoded credentials, eval() usage, SQL injection
   - **Major**: XSS vulnerabilities, Missing input validation, Insecure deserialization
   - **Minor**: Weak randomness, Plaintext password storage, Missing CSRF tokens

## Cleanup Instructions

Once you've tested these vulnerabilities, delete these files:
- `src/utils/security-issues.js`
- `src/utils/xss-vulnerable.js`
- `src/components/InsecureComponent.jsx`
- `src/utils/auth-issues.js`
- `src/utils/injection-issues.js`
- `SECURITY_TESTING.md` (this file)
