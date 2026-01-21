import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePOS } from "@/context/POSContext";
import { formatCurrency } from "@/data/mock-data";
import { Button } from "@/components/ui/button";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog";
import { 
  Banknote, 
  CreditCard, 
  Smartphone, 
  Check, 
  X,
  Calculator
} from "lucide-react";
import type { PaymentMethod } from "@/types/pos";
import { cn } from "@/lib/utils";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (paymentMethod: PaymentMethod, cashReceived?: number) => void;
}

const paymentMethods: { id: PaymentMethod; name: string; icon: React.ReactNode; color: string }[] = [
  { id: "cash", name: "Cash", icon: <Banknote className="w-6 h-6" />, color: "#00E676" },
  { id: "card", name: "Card", icon: <CreditCard className="w-6 h-6" />, color: "#2196F3" },
  { id: "e-wallet", name: "E-Wallet", icon: <Smartphone className="w-6 h-6" />, color: "#9C27B0" },
];

export function PaymentModal({ isOpen, onClose, onComplete }: PaymentModalProps) {
  const { currentOrder } = usePOS();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [cashReceived, setCashReceived] = useState("");
  const [step, setStep] = useState<"select" | "cash" | "processing" | "complete">("select");

  const quickCashAmounts = [50000, 100000, 150000, 200000];
  const cashAmount = parseInt(cashReceived.replace(/[^\d]/g, "")) || 0;
  const change = cashAmount - currentOrder.total;

  const handleMethodSelect = (method: PaymentMethod) => {
    setSelectedMethod(method);
    if (method === "cash") {
      setStep("cash");
    } else {
      setStep("processing");
      // Simulate card/e-wallet processing
      setTimeout(() => {
        setStep("complete");
      }, 1500);
    }
  };

  const handleCashPayment = () => {
    if (cashAmount >= currentOrder.total) {
      setStep("complete");
    }
  };

  const handleComplete = () => {
    if (selectedMethod) {
      onComplete(selectedMethod, selectedMethod === "cash" ? cashAmount : undefined);
    }
    handleReset();
  };

  const handleReset = () => {
    setSelectedMethod(null);
    setCashReceived("");
    setStep("select");
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  const handleCashInput = (digit: string) => {
    if (digit === "clear") {
      setCashReceived("");
    } else if (digit === "delete") {
      setCashReceived((prev) => prev.slice(0, -1));
    } else {
      setCashReceived((prev) => prev + digit);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-[#1A1D29] border-white/10 text-white p-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00D9C0]/5 via-transparent to-[#FFB84D]/5" />
        
        <div className="relative">
          <DialogHeader className="p-6 border-b border-white/10">
            <DialogTitle className="text-2xl font-['Space_Grotesk'] text-white flex items-center gap-3">
              <Calculator className="w-6 h-6 text-[#00D9C0]" />
              Payment
            </DialogTitle>
          </DialogHeader>

          <AnimatePresence mode="wait">
            {/* Payment Method Selection */}
            {step === "select" && (
              <motion.div
                key="select"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="p-6"
              >
                {/* Total Display */}
                <div className="text-center mb-8">
                  <p className="text-gray-400 font-['Manrope'] mb-1">Total Amount</p>
                  <p className="text-5xl font-bold font-['JetBrains_Mono'] text-[#00D9C0]">
                    {formatCurrency(currentOrder.total)}
                  </p>
                </div>

                {/* Payment Methods */}
                <div className="space-y-3">
                  {paymentMethods.map((method) => (
                    <motion.button
                      key={method.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleMethodSelect(method.id)}
                      className="w-full flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all"
                    >
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${method.color}20` }}
                      >
                        <div style={{ color: method.color }}>{method.icon}</div>
                      </div>
                      <span className="text-lg font-['Space_Grotesk'] text-white">
                        {method.name}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Cash Payment */}
            {step === "cash" && (
              <motion.div
                key="cash"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="p-6"
              >
                {/* Amount Display */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <p className="text-gray-400 text-sm font-['Manrope'] mb-1">Total</p>
                    <p className="text-xl font-bold font-['JetBrains_Mono'] text-white">
                      {formatCurrency(currentOrder.total)}
                    </p>
                  </div>
                  <div className={cn(
                    "rounded-xl p-4 border",
                    change >= 0 
                      ? "bg-[#00E676]/10 border-[#00E676]/30" 
                      : "bg-white/5 border-white/10"
                  )}>
                    <p className="text-gray-400 text-sm font-['Manrope'] mb-1">Change</p>
                    <p className={cn(
                      "text-xl font-bold font-['JetBrains_Mono']",
                      change >= 0 ? "text-[#00E676]" : "text-gray-500"
                    )}>
                      {change >= 0 ? formatCurrency(change) : "-"}
                    </p>
                  </div>
                </div>

                {/* Cash Received Input */}
                <div className="mb-4">
                  <p className="text-gray-400 text-sm font-['Manrope'] mb-2">Cash Received</p>
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <p className="text-3xl font-bold font-['JetBrains_Mono'] text-[#00D9C0] text-right">
                      {cashReceived ? formatCurrency(cashAmount) : "Rp 0"}
                    </p>
                  </div>
                </div>

                {/* Quick Amount Buttons */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {quickCashAmounts.map((amount) => (
                    <Button
                      key={amount}
                      variant="outline"
                      onClick={() => setCashReceived(amount.toString())}
                      className="h-12 bg-white/5 border-white/10 text-white hover:bg-[#00D9C0]/10 hover:border-[#00D9C0]/50 hover:text-[#00D9C0] rounded-xl font-['JetBrains_Mono'] transition-all"
                    >
                      {formatCurrency(amount)}
                    </Button>
                  ))}
                </div>
                <Button
                  variant="outline"
                  onClick={() => setCashReceived(Math.ceil(currentOrder.total / 1000) * 1000 + "")}
                  className="w-full h-12 mb-4 bg-white/5 border-white/10 text-white hover:bg-[#00D9C0]/10 hover:border-[#00D9C0]/50 hover:text-[#00D9C0] rounded-xl font-['Manrope'] transition-all"
                >
                  Exact Amount
                </Button>

                {/* Numeric Keypad */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {["7", "8", "9", "4", "5", "6", "1", "2", "3", "clear", "0", "delete"].map((btn) => (
                    <Button
                      key={btn}
                      variant="ghost"
                      onClick={() => handleCashInput(btn)}
                      className={cn(
                        "h-12 rounded-xl font-['JetBrains_Mono'] text-lg transition-all active:scale-95",
                        btn === "clear" || btn === "delete"
                          ? "text-gray-400 hover:text-white hover:bg-white/10"
                          : "text-white hover:bg-white/10"
                      )}
                    >
                      {btn === "clear" ? "C" : btn === "delete" ? "⌫" : btn}
                    </Button>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setStep("select")}
                    className="h-12 bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl font-['Manrope']"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                  <Button
                    onClick={handleCashPayment}
                    disabled={cashAmount < currentOrder.total}
                    className={cn(
                      "h-12 bg-gradient-to-r from-[#00D9C0] to-[#00a896] text-[#1A1D29] font-semibold rounded-xl font-['Manrope'] shadow-lg shadow-[#00D9C0]/30 transition-all",
                      cashAmount < currentOrder.total && "opacity-50 cursor-not-allowed"
                    )}
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Confirm
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Processing */}
            {step === "processing" && (
              <motion.div
                key="processing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-12 flex flex-col items-center justify-center"
              >
                <div className="w-16 h-16 border-4 border-[#00D9C0]/30 border-t-[#00D9C0] rounded-full animate-spin mb-6" />
                <p className="text-white font-['Space_Grotesk'] text-lg">Processing Payment...</p>
                <p className="text-gray-400 font-['Manrope'] text-sm mt-2">Please wait</p>
              </motion.div>
            )}

            {/* Complete */}
            {step === "complete" && (
              <motion.div
                key="complete"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="p-8 flex flex-col items-center justify-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 10, delay: 0.2 }}
                  className="w-20 h-20 rounded-full bg-[#00E676] flex items-center justify-center mb-6 shadow-lg shadow-[#00E676]/30"
                >
                  <Check className="w-10 h-10 text-[#1A1D29]" />
                </motion.div>
                <h3 className="text-2xl font-bold font-['Space_Grotesk'] text-white mb-2">
                  Payment Successful!
                </h3>
                <p className="text-[#00D9C0] font-['JetBrains_Mono'] text-3xl font-bold mb-2">
                  {formatCurrency(currentOrder.total)}
                </p>
                {selectedMethod === "cash" && change > 0 && (
                  <p className="text-[#00E676] font-['Manrope'] mb-6">
                    Change: <span className="font-['JetBrains_Mono'] font-bold">{formatCurrency(change)}</span>
                  </p>
                )}
                <Button
                  onClick={handleComplete}
                  className="w-full h-14 bg-gradient-to-r from-[#00D9C0] to-[#00a896] text-[#1A1D29] font-bold rounded-xl font-['Manrope'] shadow-lg shadow-[#00D9C0]/30 transition-all"
                >
                  Complete
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}
