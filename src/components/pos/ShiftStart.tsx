import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Clock, DollarSign, LogOut } from "lucide-react";
import { formatCurrency } from "@/data/mock-data";

export function ShiftStart() {
  const { user, logout, startShift } = useAuth();
  const [startingCash, setStartingCash] = useState("");
  const [error, setError] = useState("");

  const handleStartShift = () => {
    const amount = parseFloat(startingCash.replace(/[^\d]/g, ""));
    if (isNaN(amount) || amount < 0) {
      setError("Please enter a valid starting cash amount");
      return;
    }
    startShift(amount);
  };

  const handleCashInput = (value: string) => {
    const numericValue = value.replace(/[^\d]/g, "");
    setStartingCash(numericValue);
    setError("");
  };

  const quickAmounts = [100000, 200000, 300000, 500000];

  return (
    <div className="min-h-screen bg-[#1A1D29] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A1D29] via-[#1A1D29] to-[#0f3d38] opacity-80" />
      
      {/* Mesh gradient overlay */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#00D9C0]/20 via-transparent to-transparent blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#FFB84D]/10 via-transparent to-transparent blur-3xl" />
      
      {/* Noise texture */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* User Profile */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 15 }}
            className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#00D9C0] to-[#00a896] p-1 shadow-lg shadow-[#00D9C0]/30"
          >
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <div className="w-full h-full rounded-full bg-[#1A1D29] flex items-center justify-center">
                <span className="text-2xl font-bold text-[#00D9C0]">
                  {user?.name?.charAt(0)}
                </span>
              </div>
            )}
          </motion.div>
          <h1 className="text-2xl font-bold text-white font-['Space_Grotesk'] tracking-tight">
            Welcome, {user?.name}
          </h1>
          <p className="text-gray-400 mt-1 font-['Manrope'] capitalize">{user?.role}</p>
        </div>

        {/* Glass Card */}
        <div className="backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#00D9C0]/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-[#00D9C0]" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white font-['Space_Grotesk']">
                Start New Shift
              </h2>
              <p className="text-gray-400 text-sm font-['Manrope']">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>

          {/* Starting Cash Input */}
          <div className="mb-6">
            <label className="block text-gray-400 text-sm mb-2 font-['Manrope']">
              Starting Cash Amount
            </label>
            <div className="relative">
              <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="0"
                value={startingCash ? formatCurrency(parseInt(startingCash)) : ""}
                onChange={(e) => handleCashInput(e.target.value)}
                className="pl-12 h-14 bg-white/5 border-white/10 text-white text-xl font-['JetBrains_Mono'] rounded-xl focus:border-[#00D9C0] focus:ring-[#00D9C0]/20"
              />
            </div>
            {error && (
              <p className="text-[#FF5252] text-sm mt-2 font-['Manrope']">{error}</p>
            )}
          </div>

          {/* Quick Amount Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {quickAmounts.map((amount) => (
              <Button
                key={amount}
                variant="outline"
                onClick={() => setStartingCash(amount.toString())}
                className="h-12 bg-white/5 border-white/10 text-white hover:bg-[#00D9C0]/10 hover:border-[#00D9C0]/50 hover:text-[#00D9C0] rounded-xl font-['JetBrains_Mono'] transition-all"
              >
                {formatCurrency(amount)}
              </Button>
            ))}
          </div>

          {/* Start Shift Button */}
          <Button
            onClick={handleStartShift}
            className="w-full h-14 bg-gradient-to-r from-[#00D9C0] to-[#00a896] hover:from-[#00c4ad] hover:to-[#009688] text-[#1A1D29] font-semibold rounded-xl font-['Manrope'] shadow-lg shadow-[#00D9C0]/30 transition-all active:scale-[0.98]"
          >
            Start Shift
          </Button>

          {/* Logout Button */}
          <Button
            variant="ghost"
            onClick={logout}
            className="w-full h-12 mt-4 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl font-['Manrope'] flex items-center justify-center gap-2 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Switch User
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
