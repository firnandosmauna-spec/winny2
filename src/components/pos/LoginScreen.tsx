import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Lock, Delete, Fingerprint } from "lucide-react";

export function LoginScreen() {
  const { login } = useAuth();
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [isShaking, setIsShaking] = useState(false);

  const handlePinInput = (digit: string) => {
    if (pin.length < 4) {
      const newPin = pin + digit;
      setPin(newPin);
      setError("");
      
      if (newPin.length === 4) {
        const success = login(newPin);
        if (!success) {
          setError("Invalid PIN. Please try again.");
          setIsShaking(true);
          setTimeout(() => {
            setIsShaking(false);
            setPin("");
          }, 500);
        }
      }
    }
  };

  const handleDelete = () => {
    setPin((prev) => prev.slice(0, -1));
    setError("");
  };

  const handleClear = () => {
    setPin("");
    setError("");
  };

  const keypadButtons = [
    "1", "2", "3",
    "4", "5", "6",
    "7", "8", "9",
    "clear", "0", "delete",
  ];

  return (
    <div className="min-h-screen bg-[#1A1D29] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A1D29] via-[#1A1D29] to-[#0f3d38] opacity-80" />
      
      {/* Mesh gradient overlay */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#00D9C0]/20 via-transparent to-transparent blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#FFB84D]/10 via-transparent to-transparent blur-3xl" />
      
      {/* Subtle noise texture */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 15, delay: 0.1 }}
            className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#00D9C0] to-[#00a896] flex items-center justify-center shadow-lg shadow-[#00D9C0]/30"
          >
            <span className="text-3xl font-bold text-[#1A1D29] font-['Space_Grotesk']">POS</span>
          </motion.div>
          <h1 className="text-3xl font-bold text-white font-['Space_Grotesk'] tracking-tight">
            POS Kasir
          </h1>
          <p className="text-gray-400 mt-2 font-['Manrope']">Enter your PIN to continue</p>
        </div>

        {/* Glass Card */}
        <div className="backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 p-8 shadow-2xl">
          {/* PIN Display */}
          <motion.div
            animate={isShaking ? { x: [-10, 10, -10, 10, 0] } : {}}
            transition={{ duration: 0.5 }}
            className="flex justify-center gap-4 mb-8"
          >
            {[0, 1, 2, 3].map((index) => (
              <motion.div
                key={index}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ 
                  scale: 1, 
                  opacity: 1,
                  backgroundColor: pin.length > index ? "#00D9C0" : "rgba(255,255,255,0.1)" 
                }}
                transition={{ delay: index * 0.05 }}
                className="w-4 h-4 rounded-full border-2 border-[#00D9C0]/50"
              />
            ))}
          </motion.div>

          {/* Error Message */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-center text-[#FF5252] text-sm mb-4 font-['Manrope']"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Keypad */}
          <div className="grid grid-cols-3 gap-3">
            {keypadButtons.map((btn, index) => {
              if (btn === "clear") {
                return (
                  <Button
                    key={btn}
                    variant="ghost"
                    onClick={handleClear}
                    className="h-16 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl font-['Manrope'] text-sm transition-all active:scale-95"
                  >
                    Clear
                  </Button>
                );
              }
              if (btn === "delete") {
                return (
                  <Button
                    key={btn}
                    variant="ghost"
                    onClick={handleDelete}
                    className="h-16 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-all active:scale-95"
                  >
                    <Delete className="w-5 h-5" />
                  </Button>
                );
              }
              return (
                <motion.div
                  key={btn}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.03 }}
                >
                  <Button
                    variant="ghost"
                    onClick={() => handlePinInput(btn)}
                    className="w-full h-16 text-2xl font-semibold text-white hover:bg-white/10 rounded-xl font-['JetBrains_Mono'] transition-all active:scale-95 active:bg-[#00D9C0]/20"
                  >
                    {btn}
                  </Button>
                </motion.div>
              );
            })}
          </div>

          {/* Biometric Option (for mobile) */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <Button
              variant="ghost"
              className="w-full h-14 text-gray-400 hover:text-[#00D9C0] hover:bg-[#00D9C0]/10 rounded-xl font-['Manrope'] flex items-center justify-center gap-3 transition-all"
            >
              <Fingerprint className="w-5 h-5" />
              <span>Use Biometric</span>
            </Button>
          </div>
        </div>

        {/* Demo hint */}
        <p className="text-center text-gray-500 text-sm mt-6 font-['Manrope']">
          Demo PIN: <span className="text-[#00D9C0] font-['JetBrains_Mono']">1234</span> or <span className="text-[#00D9C0] font-['JetBrains_Mono']">5678</span>
        </p>
      </motion.div>
    </div>
  );
}
