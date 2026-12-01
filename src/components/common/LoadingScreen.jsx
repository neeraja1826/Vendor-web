import "./LoadingScreen.css";

export default function LoadingScreen() {
  return (
    <main
      className="vendor-loading-screen"
      role="status"
      aria-label="Loading Aumveda Vendor Portal"
    >
      <div className="vendor-loading-spinner" aria-hidden="true" />
      <span>Loading…</span>
    </main>
  );
}
