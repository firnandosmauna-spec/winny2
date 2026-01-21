import React, { createContext, useContext, useState, useCallback } from "react";
import type { Order, OrderItem, Product, ProductModifier, PaymentMethod } from "@/types/pos";

interface POSContextType {
  currentOrder: Order;
  heldOrders: Order[];
  addItem: (product: Product, modifiers?: ProductModifier[], notes?: string) => void;
  removeItem: (itemId: string) => void;
  updateItemQuantity: (itemId: string, quantity: number) => void;
  applyDiscount: (amount: number, type: 'percentage' | 'fixed') => void;
  clearDiscount: () => void;
  holdOrder: () => void;
  recallOrder: (orderId: string) => void;
  clearOrder: () => void;
  completeOrder: (paymentMethod: PaymentMethod) => Order;
}

const TAX_RATE = 0.11; // 11% PPN Indonesia

const createEmptyOrder = (): Order => ({
  id: Date.now().toString(),
  items: [],
  subtotal: 0,
  tax: 0,
  discount: 0,
  total: 0,
  status: 'active',
  createdAt: new Date(),
});

const calculateOrderTotals = (items: OrderItem[], discount: number, discountType?: 'percentage' | 'fixed'): Pick<Order, 'subtotal' | 'tax' | 'total' | 'discount'> => {
  const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
  
  let discountAmount = 0;
  if (discountType === 'percentage') {
    discountAmount = (subtotal * discount) / 100;
  } else if (discountType === 'fixed') {
    discountAmount = discount;
  }
  
  const afterDiscount = subtotal - discountAmount;
  const tax = afterDiscount * TAX_RATE;
  const total = afterDiscount + tax;
  
  return {
    subtotal,
    tax,
    discount: discountAmount,
    total: Math.max(0, total),
  };
};

const POSContext = createContext<POSContextType | undefined>(undefined);

export function POSProvider({ children }: { children: React.ReactNode }) {
  const [currentOrder, setCurrentOrder] = useState<Order>(createEmptyOrder());
  const [heldOrders, setHeldOrders] = useState<Order[]>([]);
  const [discountValue, setDiscountValue] = useState(0);
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed' | undefined>();

  const addItem = useCallback((product: Product, modifiers?: ProductModifier[], notes?: string) => {
    setCurrentOrder((prev) => {
      const modifierTotal = modifiers?.reduce((sum, m) => sum + m.price, 0) || 0;
      const itemPrice = product.price + modifierTotal;
      
      // Check if same product with same modifiers exists
      const existingItemIndex = prev.items.findIndex(
        (item) =>
          item.product.id === product.id &&
          JSON.stringify(item.modifiers?.map(m => m.id).sort()) === JSON.stringify(modifiers?.map(m => m.id).sort() || [])
      );

      let newItems: OrderItem[];
      
      if (existingItemIndex >= 0 && !notes) {
        newItems = prev.items.map((item, index) =>
          index === existingItemIndex
            ? {
                ...item,
                quantity: item.quantity + 1,
                subtotal: (item.quantity + 1) * (item.product.price + (item.modifiers?.reduce((sum, m) => sum + m.price, 0) || 0)),
              }
            : item
        );
      } else {
        const newItem: OrderItem = {
          id: Date.now().toString(),
          product,
          quantity: 1,
          notes,
          modifiers,
          subtotal: itemPrice,
        };
        newItems = [...prev.items, newItem];
      }

      const totals = calculateOrderTotals(newItems, discountValue, discountType);
      
      return {
        ...prev,
        items: newItems,
        ...totals,
        discountType,
      };
    });
  }, [discountValue, discountType]);

  const removeItem = useCallback((itemId: string) => {
    setCurrentOrder((prev) => {
      const newItems = prev.items.filter((item) => item.id !== itemId);
      const totals = calculateOrderTotals(newItems, discountValue, discountType);
      
      return {
        ...prev,
        items: newItems,
        ...totals,
        discountType,
      };
    });
  }, [discountValue, discountType]);

  const updateItemQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    
    setCurrentOrder((prev) => {
      const newItems = prev.items.map((item) =>
        item.id === itemId
          ? {
              ...item,
              quantity,
              subtotal: quantity * (item.product.price + (item.modifiers?.reduce((sum, m) => sum + m.price, 0) || 0)),
            }
          : item
      );
      const totals = calculateOrderTotals(newItems, discountValue, discountType);
      
      return {
        ...prev,
        items: newItems,
        ...totals,
        discountType,
      };
    });
  }, [removeItem, discountValue, discountType]);

  const applyDiscount = useCallback((amount: number, type: 'percentage' | 'fixed') => {
    setDiscountValue(amount);
    setDiscountType(type);
    
    setCurrentOrder((prev) => {
      const totals = calculateOrderTotals(prev.items, amount, type);
      return {
        ...prev,
        ...totals,
        discountType: type,
      };
    });
  }, []);

  const clearDiscount = useCallback(() => {
    setDiscountValue(0);
    setDiscountType(undefined);
    
    setCurrentOrder((prev) => {
      const totals = calculateOrderTotals(prev.items, 0, undefined);
      return {
        ...prev,
        ...totals,
        discountType: undefined,
      };
    });
  }, []);

  const holdOrder = useCallback(() => {
    if (currentOrder.items.length === 0) return;
    
    const orderToHold = { ...currentOrder, status: 'held' as const };
    setHeldOrders((prev) => [...prev, orderToHold]);
    setCurrentOrder(createEmptyOrder());
    setDiscountValue(0);
    setDiscountType(undefined);
  }, [currentOrder]);

  const recallOrder = useCallback((orderId: string) => {
    const orderToRecall = heldOrders.find((o) => o.id === orderId);
    if (orderToRecall) {
      // Hold current order if it has items
      if (currentOrder.items.length > 0) {
        const orderToHold = { ...currentOrder, status: 'held' as const };
        setHeldOrders((prev) => [...prev.filter((o) => o.id !== orderId), orderToHold]);
      } else {
        setHeldOrders((prev) => prev.filter((o) => o.id !== orderId));
      }
      
      setCurrentOrder({ ...orderToRecall, status: 'active' });
      setDiscountValue(orderToRecall.discount);
      setDiscountType(orderToRecall.discountType);
    }
  }, [currentOrder, heldOrders]);

  const clearOrder = useCallback(() => {
    setCurrentOrder(createEmptyOrder());
    setDiscountValue(0);
    setDiscountType(undefined);
  }, []);

  const completeOrder = useCallback((paymentMethod: PaymentMethod) => {
    const completedOrder: Order = {
      ...currentOrder,
      status: 'completed',
      completedAt: new Date(),
      paymentMethod,
    };
    
    setCurrentOrder(createEmptyOrder());
    setDiscountValue(0);
    setDiscountType(undefined);
    
    return completedOrder;
  }, [currentOrder]);

  return (
    <POSContext.Provider
      value={{
        currentOrder,
        heldOrders,
        addItem,
        removeItem,
        updateItemQuantity,
        applyDiscount,
        clearDiscount,
        holdOrder,
        recallOrder,
        clearOrder,
        completeOrder,
      }}
    >
      {children}
    </POSContext.Provider>
  );
}

export function usePOS() {
  const context = useContext(POSContext);
  if (context === undefined) {
    throw new Error("usePOS must be used within a POSProvider");
  }
  return context;
}
