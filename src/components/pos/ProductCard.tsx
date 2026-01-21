import { motion } from "framer-motion";
import type { Product } from "@/types/pos";
import { formatCurrency } from "@/data/mock-data";

interface ProductCardProps {
  product: Product;
  onClick: () => void;
  onLongPress?: () => void;
  index: number;
}

export function ProductCard({ product, onClick, onLongPress, index }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      onContextMenu={(e) => {
        e.preventDefault();
        onLongPress?.();
      }}
      className="group cursor-pointer"
    >
      <div className="relative backdrop-blur-sm bg-white/5 rounded-2xl border border-white/10 overflow-hidden transition-all duration-300 hover:bg-white/10 hover:border-[#00D9C0]/30 hover:shadow-lg hover:shadow-[#00D9C0]/10">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1D29]/80 via-transparent to-transparent" />
          
          {/* Price badge */}
          <div className="absolute bottom-3 left-3 right-3">
            <span className="inline-block px-3 py-1.5 rounded-lg bg-[#1A1D29]/80 backdrop-blur-sm border border-white/10 text-[#00D9C0] font-['JetBrains_Mono'] font-semibold text-sm">
              {formatCurrency(product.price)}
            </span>
          </div>
          
          {/* Modifier indicator */}
          {product.modifiers && product.modifiers.length > 0 && (
            <div className="absolute top-3 right-3">
              <div className="w-6 h-6 rounded-full bg-[#FFB84D]/20 border border-[#FFB84D]/50 flex items-center justify-center">
                <span className="text-[#FFB84D] text-xs font-bold">+</span>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-white font-['Space_Grotesk'] font-semibold text-base truncate group-hover:text-[#00D9C0] transition-colors">
            {product.name}
          </h3>
          {product.description && (
            <p className="text-gray-400 text-sm font-['Manrope'] mt-1 line-clamp-1">
              {product.description}
            </p>
          )}
        </div>

        {/* Glow effect on hover */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="absolute inset-0 rounded-2xl border border-[#00D9C0]/40" style={{ boxShadow: '0 0 20px rgba(0, 217, 192, 0.15)' }} />
        </div>
      </div>
    </motion.div>
  );
}
