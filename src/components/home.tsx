import { AuthProvider } from "@/context/AuthContext";
import { POSApp } from "@/components/pos";

function Home() {
  return (
    <AuthProvider>
      <POSApp />
    </AuthProvider>
  );
}

export default Home;
