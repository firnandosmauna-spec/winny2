import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { formatCurrency } from "@/data/mock-data";
import type { Order, PaymentMethod } from "@/types/pos";
import { Button } from "@/components/ui/button";
import { Check, Printer, Mail, MessageSquare, X } from "lucide-react";

interface SuccessAnimationProps {
  isVisible: boolean;
  order: Order | null;
  onClose: () => void;
}

const confettiColors = ["#00D9C0", "#FFB84D", "#00E676", "#2196F3", "#9C27B0"];

function Confetti() {
  const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.5,
    duration: 2 + Math.random() * 2,
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
    rotation: Math.random() * 360,
    size: 4 + Math.random() * 8,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {confettiPieces.map((piece) => (
        <motion.div
          key={piece.id}
          initial={{
            x: `${piece.x}vw`,
            y: -20,
            rotate: 0,
            opacity: 1,
          }}
          animate={{
            y: "100vh",
            rotate: piece.rotation * 3,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            width: piece.size,
            height: piece.size,
            backgroundColor: piece.color,
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
          }}
        />
      ))}
    </div>
  );
}

export function SuccessAnimation({ isVisible, order, onClose }: SuccessAnimationProps) {
  useEffect(() => {
    if (isVisible) {
      // Trigger haptic feedback on mobile (if available)
      if ("vibrate" in navigator) {
        navigator.vibrate([50, 50, 100]);
      }
    }
  }, [isVisible]);

  const getPaymentMethodName = (method?: PaymentMethod) => {
    switch (method) {
      case "cash":
        return "Cash";
      case "card":
        return "Card";
      case "e-wallet":
        return "E-Wallet";
      default:
        return "Unknown";
    }
  };

  return (
    <AnimatePresence>
      {isVisible && order && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1D29]/95 backdrop-blur-xl"
        >
          <Confetti />
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 15 }}
            className="relative w-full max-w-md mx-4"
          >
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="absolute -top-12 right-0 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </Button>

            {/* Success Card */}
            <div className="bg-[#1A1D29] rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
              {/* Header */}
              <div className="p-8 text-center bg-gradient-to-br from-[#00E676]/10 via-[#00D9C0]/5 to-transparent">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 10, delay: 0.2 }}
                  className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#00E676] to-[#00D9C0] flex items-center justify-center shadow-lg shadow-[#00E676]/30"
                >
                  <Check className="w-12 h-12 text-[#1A1D29]" />
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl font-bold font-['Space_Grotesk'] text-white mb-2"
                >
                  Payment Successful!
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-gray-400 font-['Manrope']"
                >
                  Transaction #{order.id.slice(-6)}
                </motion.p>
              </div>

              {/* Order Details */}
              <div className="p-6 border-t border-white/10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-center mb-6"
                >
                  <p className="text-gray-400 text-sm font-['Manrope'] mb-1">Total Paid</p>
                  <p className="text-5xl font-bold font-['JetBrains_Mono'] text-[#00D9C0]">
                    {formatCurrency(order.total)}
                  </p>
                  <p className="text-gray-400 text-sm font-['Manrope'] mt-2">
                    via {getPaymentMethodName(order.paymentMethod)}
                  </p>
                </motion.div>

                {/* Receipt Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="grid grid-cols-3 gap-3 mb-6"
                >
                  <Button
                    variant="outline"
                    className="h-16 flex-col gap-1 bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl font-['Manrope'] transition-all"
                  >
                    <Printer className="w-5 h-5 text-[#00D9C0]" />
                    <span className="text-xs">Print</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-16 flex-col gap-1 bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl font-['Manrope'] transition-all"
                  >
                    <Mail className="w-5 h-5 text-[#FFB84D]" />
                    <span className="text-xs">Email</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-16 flex-col gap-1 bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl font-['Manrope'] transition-all"
                  >
                    <MessageSquare className="w-5 h-5 text-[#2196F3]" />
                    <span className="text-xs">SMS</span>
                  </Button>
                </motion.div>

                {/* Done Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <Button
                    onClick={onClose}
                    className="w-full h-14 bg-gradient-to-r from-[#00D9C0] to-[#00a896] hover:from-[#00c4ad] hover:to-[#009688] text-[#1A1D29] font-bold text-lg rounded-xl font-['Manrope'] shadow-lg shadow-[#00D9C0]/30 transition-all active:scale-[0.98]"
                  >
                    New Order
                  </Button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
