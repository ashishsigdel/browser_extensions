let isEnabled = false;

// Listen for messages from the popup to toggle functionality
chrome.runtime.onMessage.addListener((message) => {
  if (message.action === "enable") {
    isEnabled = true;
  } else if (message.action === "disable") {
    isEnabled = false;
  }
});

// Detect Chrome focus changes and pause/play based on the toggle state
chrome.windows.onFocusChanged.addListener((windowId) => {
  if (!isEnabled) return; // Exit if the extension is disabled

  if (windowId === chrome.windows.WINDOW_ID_NONE) {
    // Chrome is inactive, send a pause message
    sendMessageToYouTubeTabs({ action: "pause" });
  } else {
    // Chrome is active, send a play message
    sendMessageToYouTubeTabs({ action: "play" });
  }
});

// Function to send play/pause messages to YouTube tabs
function sendMessageToYouTubeTabs(message) {
  chrome.tabs.query({ url: "*://www.youtube.com/*" }, (tabs) => {
    tabs.forEach((tab) => {
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: (msg) => {
          const video = document.querySelector("video");
          if (video) {
            if (msg.action === "pause") {
              video.pause();
            } else if (msg.action === "play") {
              video.play();
            }
          }
        },
        args: [message],
      });
    });
  });
}
