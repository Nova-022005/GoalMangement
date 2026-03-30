// SECURITY ISSUE: XSS and Unsafe HTML Injection

// Creates HTML without proper sanitization
export const createGoalHTML = (goalTitle, goalDescription) => {
  // SECURITY ISSUE: Direct string concatenation into HTML
  return `
    <div class="goal">
      <h3>${goalTitle}</h3>
      <p>${goalDescription}</p>
    </div>
  `;
};

// SECURITY ISSUE: Use dangerouslySetInnerHTML (React-specific)
export const renderUnsafeContent = (content) => {
  return {
    __html: content
  };
};

// SECURITY ISSUE: Unsafe DOM manipulation
export const insertGoalContent = (elementId, content) => {
  const element = document.getElementById(elementId);
  if (element) {
    element.innerHTML = content;
  }
};

// SECURITY ISSUE: Setting innerHTML instead of textContent
export const displayUserMessage = (userId, messageText) => {
  const messageDiv = document.querySelector(`#message-${userId}`);
  if (messageDiv) {
    // Vulnerable to XSS
    messageDiv.innerHTML = messageText;
  }
};

// SECURITY ISSUE: Unsafe eval with user input
export const executeFromUserConfig = (userConfig) => {
  if (userConfig && userConfig.customScript) {
    eval(userConfig.customScript);
  }
};

export const unsafeTemplateRendering = (templateString, data) => {
  // SECURITY ISSUE: Simple template substitution without sanitization
  let result = templateString;
  for (const key in data) {
    result = result.replace(`{{${key}}}`, data[key]);
  }
  return result;
};
