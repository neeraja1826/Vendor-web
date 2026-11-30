import splashScreen from "../../../assets/splash-screen.png";

import "./LoadingScreen.css";

export default function LoadingScreen() {
  return (
    <main
      className="vendor-startup-splash"
      role="status"
      aria-label="Loading Aumveda Vendor Portal"
    >
      <img
        src={splashScreen}
        alt="Aumveda Wellness Vendor Portal"
      />
    </main>
  );
}