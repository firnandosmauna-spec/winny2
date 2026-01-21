import { useState } from "react";
import { motion } from "framer-motion";
import { usePOS } from "@/context/POSContext";
import { formatCurrency } from "@/data/mock-data";
import { Button } from "@/components/ui/button";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog";
import { Percent, Tag, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface DiscountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DiscountModal({ isOpen, onClose }: DiscountModalProps) {
  const { currentOrder, applyDiscount, clearDiscount } = usePOS();
  const [discountType, setDiscountType] = useState<"percentage" | "fixed">("percentage");
  const [discountValue, setDiscountValue] = useState("");

  const quickPercentages = [5, 10, 15, 20];
  const quickAmounts = [5000, 10000, 20000, 50000];

  const handleApplyDiscount = () => {
    const value = parseFloat(discountValue);
    if (!isNaN(value) && value > 0) {
      if (discountType === "percentage" && value > 100) {
        return; // Can't discount more than 100%
      }
      applyDiscount(value, discountType);
      onClose();
      setDiscountValue("");
    }
  };

  const handleClearDiscount = () => {
    clearDiscount();
    setDiscountValue("");
    onClose();
  };

  const handleQuickSelect = (value: number) => {
    setDiscountValue(value.toString());
  };

  const handleKeypadInput = (input: string) => {
    if (input === "clear") {
      setDiscountValue("");
    } else if (input === "delete") {
      setDiscountValue((prev) => prev.slice(0, -1));
    } else if (input === ".") {
      if (!discountValue.includes(".")) {
        setDiscountValue((prev) => prev + ".");
      }
    } else {
      setDiscountValue((prev) => prev + input);
    }
  };

  const calculatedDiscount = () => {
    const value = parseFloat(discountValue);
    if (isNaN(value) || value <= 0) return 0;
    if (discountType === "percentage") {
      return (currentOrder.subtotal * value) / 100;
    }
    return value;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[450px] bg-[#1A1D29] border-white/10 text-white p-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFB84D]/5 via-transparent to-[#00D9C0]/5" />
        
        <div className="relative">
          <DialogHeader className="p-6 border-b border-white/10">
            <DialogTitle className="text-xl font-['Space_Grotesk'] text-white flex items-center gap-3">
              <Percent className="w-5 h-5 text-[#FFB84D]" />
              Apply Discount
            </DialogTitle>
          </DialogHeader>

          <div className="p-6">
            {/* Discount Type Toggle */}
            <div className="flex gap-2 mb-6">
              <Button
                variant="outline"
                onClick={() => setDiscountType("percentage")}
                className={cn(
                  "flex-1 h-12 rounded-xl font-['Manrope'] transition-all",
                  discountType === "percentage"
                    ? "bg-[#FFB84D] text-[#1A1D29] border-[#FFB84D] hover:bg-[#FFB84D]/90"
                    : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                )}
              >
                <Percent className="w-4 h-4 mr-2" />
                Percentage
              </Button>
              <Button
                variant="outline"
                onClick={() => setDiscountType("fixed")}
                className={cn(
                  "flex-1 h-12 rounded-xl font-['Manrope'] transition-all",
                  discountType === "fixed"
                    ? "bg-[#FFB84D] text-[#1A1D29] border-[#FFB84D] hover:bg-[#FFB84D]/90"
                    : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                )}
              >
                <Tag className="w-4 h-4 mr-2" />
                Fixed Amount
              </Button>
            </div>

            {/* Discount Value Display */}
            <div className="mb-4">
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="flex items-center justify-end gap-2">
                  <span className="text-3xl font-bold font-['JetBrains_Mono'] text-[#FFB84D]">
                    {discountType === "percentage" 
                      ? `${discountValue || "0"}%` 
                      : formatCurrency(parseInt(discountValue) || 0)}
                  </span>
                </div>
                {discountValue && (
                  <p className="text-right text-gray-400 text-sm font-['Manrope'] mt-2">
                    Discount: {formatCurrency(calculatedDiscount())}
                  </p>
                )}
              </div>
            </div>

            {/* Quick Select Buttons */}
            <div className="grid grid-cols-4 gap-2 mb-4">
              {(discountType === "percentage" ? quickPercentages : quickAmounts).map((value) => (
                <Button
                  key={value}
                  variant="outline"
                  onClick={() => handleQuickSelect(value)}
                  className="h-10 bg-white/5 border-white/10 text-white hover:bg-[#FFB84D]/10 hover:border-[#FFB84D]/50 hover:text-[#FFB84D] rounded-xl font-['JetBrains_Mono'] text-sm transition-all"
                >
                  {discountType === "percentage" ? `${value}%` : formatCurrency(value)}
                </Button>
              ))}
            </div>

            {/* Numeric Keypad */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              {["7", "8", "9", "4", "5", "6", "1", "2", "3", ".", "0", "delete"].map((btn) => (
                <Button
                  key={btn}
                  variant="ghost"
                  onClick={() => handleKeypadInput(btn)}
                  className={cn(
                    "h-12 rounded-xl font-['JetBrains_Mono'] text-lg transition-all active:scale-95",
                    btn === "." || btn === "delete"
                      ? "text-gray-400 hover:text-white hover:bg-white/10"
                      : "text-white hover:bg-white/10"
                  )}
                >
                  {btn === "delete" ? "⌫" : btn}
                </Button>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <Button
                onClick={handleApplyDiscount}
                disabled={!discountValue || parseFloat(discountValue) <= 0}
                className={cn(
                  "w-full h-12 bg-gradient-to-r from-[#FFB84D] to-[#FF9800] text-[#1A1D29] font-semibold rounded-xl font-['Manrope'] shadow-lg shadow-[#FFB84D]/30 transition-all",
                  (!discountValue || parseFloat(discountValue) <= 0) && "opacity-50 cursor-not-allowed"
                )}
              >
                Apply Discount
              </Button>
              {currentOrder.discount > 0 && (
                <Button
                  variant="outline"
                  onClick={handleClearDiscount}
                  className="w-full h-12 bg-white/5 border-white/10 text-gray-400 hover:text-[#FF5252] hover:bg-[#FF5252]/10 hover:border-[#FF5252]/50 rounded-xl font-['Manrope'] transition-all flex items-center justify-center gap-2"
                >
                  <X className="w-4 h-4" />
                  Remove Current Discount
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
