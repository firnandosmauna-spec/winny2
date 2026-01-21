import { useState } from "react";
import { motion } from "framer-motion";
import { usePOS } from "@/context/POSContext";
import { formatCurrency } from "@/data/mock-data";
import type { Product, ProductModifier } from "@/types/pos";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog";
import { Check, Plus, Minus, StickyNote } from "lucide-react";
import { cn } from "@/lib/utils";

interface ModifierModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
}

export function ModifierModal({ isOpen, onClose, product }: ModifierModalProps) {
  const { addItem } = usePOS();
  const [selectedModifiers, setSelectedModifiers] = useState<ProductModifier[]>([]);
  const [notes, setNotes] = useState("");
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const toggleModifier = (modifier: ProductModifier) => {
    setSelectedModifiers((prev) => {
      const exists = prev.find((m) => m.id === modifier.id);
      if (exists) {
        return prev.filter((m) => m.id !== modifier.id);
      }
      return [...prev, modifier];
    });
  };

  const calculateTotal = () => {
    const modifierTotal = selectedModifiers.reduce((sum, m) => sum + m.price, 0);
    return (product.price + modifierTotal) * quantity;
  };

  const handleAddToOrder = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product, selectedModifiers.length > 0 ? selectedModifiers : undefined, notes || undefined);
    }
    handleReset();
    onClose();
  };

  const handleReset = () => {
    setSelectedModifiers([]);
    setNotes("");
    setQuantity(1);
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[450px] bg-[#1A1D29] border-white/10 text-white p-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00D9C0]/5 via-transparent to-[#FFB84D]/5" />
        
        <div className="relative">
          {/* Product Image Header */}
          <div className="relative h-48 overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1D29] via-[#1A1D29]/50 to-transparent" />
            <div className="absolute bottom-4 left-6 right-6">
              <h2 className="text-2xl font-bold font-['Space_Grotesk'] text-white">
                {product.name}
              </h2>
              <p className="text-[#00D9C0] font-['JetBrains_Mono'] font-semibold mt-1">
                {formatCurrency(product.price)}
              </p>
            </div>
          </div>

          <div className="p-6">
            {/* Quantity Selector */}
            <div className="flex items-center justify-between mb-6 bg-white/5 rounded-xl p-4 border border-white/10">
              <span className="text-gray-400 font-['Manrope']">Quantity</span>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 rounded-lg bg-white/5 border-white/10 text-white hover:bg-white/10"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="w-8 text-center text-xl font-bold font-['JetBrains_Mono'] text-white">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 rounded-lg bg-white/5 border-white/10 text-white hover:bg-white/10"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Modifiers */}
            {product.modifiers && product.modifiers.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-400 font-['Manrope'] mb-3">
                  Modifiers (Optional)
                </h3>
                <div className="space-y-2">
                  {product.modifiers.map((modifier) => {
                    const isSelected = selectedModifiers.some((m) => m.id === modifier.id);
                    return (
                      <motion.button
                        key={modifier.id}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => toggleModifier(modifier)}
                        className={cn(
                          "w-full flex items-center justify-between p-4 rounded-xl border transition-all",
                          isSelected
                            ? "bg-[#00D9C0]/10 border-[#00D9C0]/50"
                            : "bg-white/5 border-white/10 hover:bg-white/10"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={cn(
                              "w-5 h-5 rounded-md flex items-center justify-center transition-all",
                              isSelected
                                ? "bg-[#00D9C0] text-[#1A1D29]"
                                : "border border-white/30"
                            )}
                          >
                            {isSelected && <Check className="w-3 h-3" />}
                          </div>
                          <span className="text-white font-['Manrope']">{modifier.name}</span>
                        </div>
                        <span className={cn(
                          "font-['JetBrains_Mono'] text-sm",
                          modifier.price > 0 ? "text-[#FFB84D]" : "text-gray-400"
                        )}>
                          {modifier.price > 0 ? `+${formatCurrency(modifier.price)}` : "Free"}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Notes */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <StickyNote className="w-4 h-4 text-gray-400" />
                <h3 className="text-sm font-medium text-gray-400 font-['Manrope']">
                  Notes (Optional)
                </h3>
              </div>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add special instructions..."
                className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 rounded-xl font-['Manrope'] resize-none focus:border-[#00D9C0] focus:ring-[#00D9C0]/20"
                rows={2}
              />
            </div>

            {/* Total & Add Button */}
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-gray-400 text-sm font-['Manrope']">Total</p>
                <p className="text-2xl font-bold font-['JetBrains_Mono'] text-[#00D9C0]">
                  {formatCurrency(calculateTotal())}
                </p>
              </div>
              <Button
                onClick={handleAddToOrder}
                className="flex-1 h-14 bg-gradient-to-r from-[#00D9C0] to-[#00a896] hover:from-[#00c4ad] hover:to-[#009688] text-[#1A1D29] font-bold rounded-xl font-['Manrope'] shadow-lg shadow-[#00D9C0]/30 transition-all active:scale-[0.98]"
              >
                Add to Order
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
