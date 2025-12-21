import freighterModule from "@stellar/freighter-api";

// @stellar/freighter-api v6 exports a default object, and depending on bundler interop it may be nested.
const freighter = freighterModule?.default ?? freighterModule;

export function hasFreighter() {
  // Freighter injects a provider into the page. Keep this check for nicer UX.
  return (
    typeof window !== "undefined" &&
    (typeof window.freighterApi !== "undefined" || typeof window.freighter !== "undefined")
  );
}

export async function connectWallet() {
  const connected = await freighter.isConnected();
  if (!connected?.isConnected) {
    throw new Error(
      connected?.error ? String(connected.error) : "Freighter is not installed",
    );
  }

  // Ensure app is on the allow-list (newer Freighter versions require the connection flow).
  const allowed = await freighter.isAllowed();
  if (!allowed?.isAllowed) {
    const setRes = await freighter.setAllowed();
    if (!setRes?.isAllowed) {
      throw new Error(setRes?.error ? String(setRes.error) : "Access was not granted");
    }
  }

  const access = await freighter.requestAccess();
  if (!access?.address) {
    throw new Error(access?.error ? String(access.error) : "No address returned");
  }

  return access.address;
}

export async function disconnectWallet() {
  // Freighter doesn't support programmatic disconnect; "disconnect" is app-side state.
  return true;
}
