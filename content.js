console.log("Content script loaded");

chrome.runtime.sendMessage(
  { action: "greet", data: "Hello from content script" },
  (response) => {
    console.log("Response from service worker", response);
  }
);

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log("Content script received:", message);

  if (message.action === "ping") {
    sendResponse({ status: "pong", timestamp: Date.now() });
  }

  return true;
});
