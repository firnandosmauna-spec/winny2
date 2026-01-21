import { motion, AnimatePresence } from "framer-motion";
import { usePOS } from "@/context/POSContext";
import { formatCurrency } from "@/data/mock-data";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, Pause, Percent, Tag, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

interface OrderPanelProps {
  onCharge: () => void;
  onDiscount: () => void;
  onHold: () => void;
}

export function OrderPanel({ onCharge, onDiscount, onHold }: OrderPanelProps) {
  const { currentOrder, updateItemQuantity, removeItem, clearOrder } = usePOS();

  const hasItems = currentOrder.items.length > 0;

  return (
    <div className="h-full flex flex-col bg-[#1A1D29]/50 backdrop-blur-xl border-l border-white/10">
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#00D9C0]/20 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-[#00D9C0]" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white font-['Space_Grotesk']">
                Current Order
              </h2>
              <p className="text-gray-400 text-sm font-['Manrope']">
                {currentOrder.items.length} {currentOrder.items.length === 1 ? "item" : "items"}
              </p>
            </div>
          </div>
          {hasItems && (
            <Button
              variant="ghost"
              size="icon"
              onClick={clearOrder}
              className="text-gray-400 hover:text-[#FF5252] hover:bg-[#FF5252]/10"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Order Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        <AnimatePresence mode="popLayout">
          {currentOrder.items.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50, height: 0 }}
              layout
              className="bg-white/5 rounded-xl p-4 border border-white/10"
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1 pr-4">
                  <h4 className="text-white font-['Space_Grotesk'] font-medium">
                    {item.product.name}
                  </h4>
                  {item.modifiers && item.modifiers.length > 0 && (
                    <p className="text-gray-400 text-xs font-['Manrope'] mt-1">
                      {item.modifiers.map((m) => m.name).join(", ")}
                    </p>
                  )}
                  {item.notes && (
                    <p className="text-[#FFB84D] text-xs font-['Manrope'] mt-1 italic">
                      Note: {item.notes}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-gray-400 hover:text-[#FF5252] transition-colors p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 rounded-lg bg-white/5 border-white/10 text-white hover:bg-white/10"
                  >
                    <Minus className="w-3 h-3" />
                  </Button>
                  <span className="w-8 text-center text-white font-['JetBrains_Mono'] font-medium">
                    {item.quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 rounded-lg bg-white/5 border-white/10 text-white hover:bg-white/10"
                  >
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>
                <span className="text-[#00D9C0] font-['JetBrains_Mono'] font-semibold">
                  {formatCurrency(item.subtotal)}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {!hasItems && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full flex flex-col items-center justify-center text-center py-12"
          >
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <ShoppingBag className="w-10 h-10 text-gray-600" />
            </div>
            <p className="text-gray-400 font-['Manrope']">No items in order</p>
            <p className="text-gray-500 text-sm font-['Manrope'] mt-1">
              Tap products to add them
            </p>
          </motion.div>
        )}
      </div>

      {/* Order Summary */}
      {hasItems && (
        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="flex justify-between text-gray-400 font-['Manrope'] text-sm">
            <span>Subtotal</span>
            <span className="font-['JetBrains_Mono']">{formatCurrency(currentOrder.subtotal)}</span>
          </div>
          {currentOrder.discount > 0 && (
            <div className="flex justify-between text-[#00E676] font-['Manrope'] text-sm">
              <span>Discount</span>
              <span className="font-['JetBrains_Mono']">-{formatCurrency(currentOrder.discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-gray-400 font-['Manrope'] text-sm">
            <span>Tax (11%)</span>
            <span className="font-['JetBrains_Mono']">{formatCurrency(currentOrder.tax)}</span>
          </div>
          <div className="flex justify-between text-white font-['Space_Grotesk'] text-xl font-bold pt-2 border-t border-white/10">
            <span>Total</span>
            <span className="font-['JetBrains_Mono'] text-[#00D9C0]">{formatCurrency(currentOrder.total)}</span>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="p-4 border-t border-white/10 space-y-3">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            onClick={onDiscount}
            disabled={!hasItems}
            className={cn(
              "h-12 bg-white/5 border-white/10 text-white hover:bg-[#FFB84D]/10 hover:border-[#FFB84D]/50 hover:text-[#FFB84D] rounded-xl font-['Manrope'] transition-all flex items-center gap-2",
              !hasItems && "opacity-50 cursor-not-allowed"
            )}
          >
            <Percent className="w-4 h-4" />
            Discount
          </Button>
          <Button
            variant="outline"
            onClick={onHold}
            disabled={!hasItems}
            className={cn(
              "h-12 bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl font-['Manrope'] transition-all flex items-center gap-2",
              !hasItems && "opacity-50 cursor-not-allowed"
            )}
          >
            <Pause className="w-4 h-4" />
            Hold
          </Button>
        </div>

        {/* Charge Button */}
        <Button
          onClick={onCharge}
          disabled={!hasItems}
          className={cn(
            "w-full h-16 bg-gradient-to-r from-[#00D9C0] to-[#00a896] hover:from-[#00c4ad] hover:to-[#009688] text-[#1A1D29] font-bold text-lg rounded-xl font-['Space_Grotesk'] shadow-lg shadow-[#00D9C0]/30 transition-all active:scale-[0.98]",
            !hasItems && "opacity-50 cursor-not-allowed from-gray-600 to-gray-700 shadow-none"
          )}
        >
          <span className="mr-2">Charge</span>
          <span className="font-['JetBrains_Mono']">{formatCurrency(currentOrder.total)}</span>
        </Button>
      </div>
    </div>
  );
}
