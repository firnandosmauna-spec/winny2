import { useAuth } from "@/context/AuthContext";
import { POSProvider } from "@/context/POSContext";
import { LoginScreen } from "./LoginScreen";
import { ShiftStart } from "./ShiftStart";
import { MainPOSScreen } from "./MainPOSScreen";

export function POSApp() {
  const { isAuthenticated, shift } = useAuth();

  // Not logged in - show login screen
  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  // Logged in but no active shift - show shift start screen
  if (!shift) {
    return <ShiftStart />;
  }

  // Logged in with active shift - show main POS screen
  return (
    <POSProvider>
      <MainPOSScreen />
    </POSProvider>
  );
}
