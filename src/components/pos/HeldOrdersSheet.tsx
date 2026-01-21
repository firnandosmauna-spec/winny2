import { motion, AnimatePresence } from "framer-motion";
import { usePOS } from "@/context/POSContext";
import { formatCurrency } from "@/data/mock-data";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Clock, FileText, ShoppingBag, Trash2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface HeldOrdersSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HeldOrdersSheet({ isOpen, onClose }: HeldOrdersSheetProps) {
  const { heldOrders, recallOrder } = usePOS();

  const handleRecall = (orderId: string) => {
    recallOrder(orderId);
    onClose();
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="bg-[#1A1D29] border-l border-white/10 text-white w-[400px] p-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00D9C0]/5 via-transparent to-[#FFB84D]/5 pointer-events-none" />
        
        <SheetHeader className="relative p-6 border-b border-white/10">
          <SheetTitle className="text-xl font-['Space_Grotesk'] text-white flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#FFB84D]" />
            Held Orders
          </SheetTitle>
        </SheetHeader>

        <div className="relative p-4 overflow-y-auto h-[calc(100vh-100px)]">
          {heldOrders.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full flex flex-col items-center justify-center text-center py-12"
            >
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4">
                <ShoppingBag className="w-10 h-10 text-gray-600" />
              </div>
              <p className="text-gray-400 font-['Manrope']">No held orders</p>
              <p className="text-gray-500 text-sm font-['Manrope'] mt-1">
                Orders you hold will appear here
              </p>
            </motion.div>
          ) : (
            <AnimatePresence mode="popLayout">
              {heldOrders.map((order, index) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ delay: index * 0.05 }}
                  className="mb-3"
                >
                  <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden hover:border-[#FFB84D]/30 transition-colors">
                    {/* Order Header */}
                    <div className="p-4 border-b border-white/5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-['JetBrains_Mono'] text-gray-400">
                          #{order.id.slice(-6)}
                        </span>
                        <div className="flex items-center gap-1 text-gray-400 text-xs">
                          <Clock className="w-3 h-3" />
                          <span className="font-['Manrope']">
                            {formatDistanceToNow(new Date(order.createdAt), { addSuffix: true })}
                          </span>
                        </div>
                      </div>
                      <p className="text-white font-['Space_Grotesk'] font-medium">
                        {order.items.length} {order.items.length === 1 ? "item" : "items"}
                      </p>
                    </div>

                    {/* Order Items Preview */}
                    <div className="p-4 space-y-2">
                      {order.items.slice(0, 3).map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="text-gray-300 font-['Manrope']">
                            {item.quantity}x {item.product.name}
                          </span>
                          <span className="text-gray-400 font-['JetBrains_Mono']">
                            {formatCurrency(item.subtotal)}
                          </span>
                        </div>
                      ))}
                      {order.items.length > 3 && (
                        <p className="text-gray-500 text-xs font-['Manrope']">
                          +{order.items.length - 3} more items
                        </p>
                      )}
                    </div>

                    {/* Order Total & Actions */}
                    <div className="p-4 bg-white/5 flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-xs font-['Manrope']">Total</p>
                        <p className="text-[#00D9C0] font-['JetBrains_Mono'] font-bold">
                          {formatCurrency(order.total)}
                        </p>
                      </div>
                      <Button
                        onClick={() => handleRecall(order.id)}
                        className="bg-[#FFB84D] hover:bg-[#FFB84D]/90 text-[#1A1D29] font-semibold rounded-lg font-['Manrope'] shadow-lg shadow-[#FFB84D]/30 transition-all"
                      >
                        Recall
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
