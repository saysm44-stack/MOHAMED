const configuredAiApiUrl = String(
  window.__CONSTRUCTO_AI_API_URL__ || ""
).trim();
const hasResolvedAiApiUrl =
  configuredAiApiUrl &&
  !/^%VITE_[A-Z0-9_]+%$/.test(configuredAiApiUrl);

window.CONSTRUCTO_AI_API_URL =
  window.CONSTRUCTO_AI_API_URL ||
  (hasResolvedAiApiUrl ? configuredAiApiUrl : "/api/ai/chat");
