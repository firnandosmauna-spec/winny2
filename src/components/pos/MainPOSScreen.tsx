import { useState, useMemo } from "react";
import { usePOS } from "@/context/POSContext";
import { products, formatCurrency } from "@/data/mock-data";
import type { Product, Order, PaymentMethod } from "@/types/pos";
import { QuickActionsBar } from "./QuickActionsBar";
import { CategoryFilter } from "./CategoryFilter";
import { ProductCard } from "./ProductCard";
import { OrderPanel } from "./OrderPanel";
import { PaymentModal } from "./PaymentModal";
import { DiscountModal } from "./DiscountModal";
import { ModifierModal } from "./ModifierModal";
import { HeldOrdersSheet } from "./HeldOrdersSheet";
import { ShiftSummaryModal } from "./ShiftSummaryModal";
import { SuccessAnimation } from "./SuccessAnimation";
import { ScrollArea } from "@/components/ui/scroll-area";

export function MainPOSScreen() {
  const { addItem, holdOrder, completeOrder } = usePOS();
  
  // State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Modals
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isDiscountModalOpen, setIsDiscountModalOpen] = useState(false);
  const [isModifierModalOpen, setIsModifierModalOpen] = useState(false);
  const [isHeldOrdersOpen, setIsHeldOrdersOpen] = useState(false);
  const [isShiftSummaryOpen, setIsShiftSummaryOpen] = useState(false);
  
  // Success state
  const [showSuccess, setShowSuccess] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = 
        searchQuery === "" ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = 
        selectedCategory === "all" || product.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Handlers
  const handleProductClick = (product: Product) => {
    if (product.modifiers && product.modifiers.length > 0) {
      setSelectedProduct(product);
      setIsModifierModalOpen(true);
    } else {
      addItem(product);
    }
  };

  const handleProductLongPress = (product: Product) => {
    setSelectedProduct(product);
    setIsModifierModalOpen(true);
  };

  const handleCharge = () => {
    setIsPaymentModalOpen(true);
  };

  const handlePaymentComplete = (paymentMethod: PaymentMethod) => {
    const order = completeOrder(paymentMethod);
    setCompletedOrder(order);
    setShowSuccess(true);
    setIsPaymentModalOpen(false);
  };

  const handleHold = () => {
    holdOrder();
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    setCompletedOrder(null);
  };

  return (
    <div className="h-screen flex flex-col bg-[#1A1D29] overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A1D29] via-[#1A1D29] to-[#0f3d38]/30" />
        {/* Mesh gradient */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#00D9C0]/10 via-transparent to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#FFB84D]/5 via-transparent to-transparent blur-3xl" />
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }} 
        />
        {/* Noise texture */}
        <div 
          className="absolute inset-0 opacity-[0.02]" 
          style={{ 
            backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")'
          }} 
        />
      </div>

      {/* Quick Actions Bar */}
      <QuickActionsBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onViewHeldOrders={() => setIsHeldOrdersOpen(true)}
        onViewShiftSummary={() => setIsShiftSummaryOpen(true)}
      />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Product Catalog */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Category Filter */}
          <div className="px-6 py-4 relative">
            <CategoryFilter
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
          </div>

          {/* Product Grid */}
          <ScrollArea className="flex-1 px-6 pb-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={() => handleProductClick(product)}
                  onLongPress={() => handleProductLongPress(product)}
                  index={index}
                />
              ))}
            </div>
            
            {filteredProducts.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20">
                <p className="text-gray-400 font-['Manrope'] text-lg">No products found</p>
                <p className="text-gray-500 font-['Manrope'] text-sm mt-1">
                  Try a different search or category
                </p>
              </div>
            )}
          </ScrollArea>
        </div>

        {/* Order Panel - Desktop */}
        <div className="hidden lg:block w-[380px] relative">
          <OrderPanel
            onCharge={handleCharge}
            onDiscount={() => setIsDiscountModalOpen(true)}
            onHold={handleHold}
          />
        </div>
      </div>

      {/* Mobile Bottom Order Panel */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30">
        <MobileOrderBar onCharge={handleCharge} />
      </div>

      {/* Modals */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onComplete={handlePaymentComplete}
      />

      <DiscountModal
        isOpen={isDiscountModalOpen}
        onClose={() => setIsDiscountModalOpen(false)}
      />

      <ModifierModal
        isOpen={isModifierModalOpen}
        onClose={() => setIsModifierModalOpen(false)}
        product={selectedProduct}
      />

      <HeldOrdersSheet
        isOpen={isHeldOrdersOpen}
        onClose={() => setIsHeldOrdersOpen(false)}
      />

      <ShiftSummaryModal
        isOpen={isShiftSummaryOpen}
        onClose={() => setIsShiftSummaryOpen(false)}
      />

      {/* Success Animation */}
      <SuccessAnimation
        isVisible={showSuccess}
        order={completedOrder}
        onClose={handleSuccessClose}
      />
    </div>
  );
}

// Mobile Order Bar Component
function MobileOrderBar({ onCharge }: { onCharge: () => void }) {
  const { currentOrder } = usePOS();
  
  if (currentOrder.items.length === 0) return null;

  return (
    <div className="bg-[#1A1D29]/95 backdrop-blur-xl border-t border-white/10 p-4 safe-area-pb">
      <button
        onClick={onCharge}
        className="w-full h-14 bg-gradient-to-r from-[#00D9C0] to-[#00a896] rounded-xl flex items-center justify-between px-6 shadow-lg shadow-[#00D9C0]/30 active:scale-[0.98] transition-transform"
      >
        <span className="text-[#1A1D29] font-['Manrope'] font-semibold">
          {currentOrder.items.length} {currentOrder.items.length === 1 ? "item" : "items"}
        </span>
        <span className="text-[#1A1D29] font-['JetBrains_Mono'] font-bold text-lg">
          {formatCurrency(currentOrder.total)}
        </span>
      </button>
    </div>
  );
}
