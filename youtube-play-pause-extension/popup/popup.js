document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("toggle");

  // Load the toggle state from storage
  chrome.storage.local.get("isEnabled", (data) => {
    toggle.checked = !!data.isEnabled; // Default is off
  });

  // Handle toggle changes
  toggle.addEventListener("change", () => {
    const isEnabled = toggle.checked;

    // Save the toggle state to storage
    chrome.storage.local.set({ isEnabled });

    // Send a message to the background script to update functionality
    chrome.runtime.sendMessage({ action: isEnabled ? "enable" : "disable" });
  });
});
