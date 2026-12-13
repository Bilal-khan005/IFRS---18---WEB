// Keeps the checklist ticks in the browser's own storage ("localStorage").
// They stay on this device and in this browser. Nothing is sent anywhere.

const STORAGE_NAME = "ifrs18-checklist";

// Used only if the browser blocks storage: ticks then last until the page is closed
let backup = "";

export function readTicks() {
  try {
    return localStorage.getItem(STORAGE_NAME) ?? "";
  } catch {
    return backup;
  }
}

export function saveTicks(ticks: string) {
  backup = ticks;
  try {
    localStorage.setItem(STORAGE_NAME, ticks);
  } catch {
    // Storage is blocked, so the backup above is used instead
  }
  // Tell the page that the ticks have changed, so it updates the count
  window.dispatchEvent(new Event("storage"));
}

// Lets the page know when ticks change, here or in another tab
export function watchTicks(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}
